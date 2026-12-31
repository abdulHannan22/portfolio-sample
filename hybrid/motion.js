(()=>{const details=[{problem:"Keyword search misses natural-language intent, and merchants need visibility into demand.",solution:"Gemini-assisted intent extraction maps requests into structured filters; inventory-aware queries retrieve matching products. Merchant-scoped analytics expose demand and checkout activity.",engineering:"Tenant isolation, validated filters, relational data and merchant dashboards.",stack:["React","TypeScript","Prisma","PostgreSQL","Gemini"]},{problem:"Job seekers lose track of applications and repeat manual discovery and outreach tasks.",solution:"Centralizes job discovery, matching, Kanban tracking, draft generation and scheduled recruiter outreach with approval gates.",engineering:"JWT authentication, optimistic UI, background workflows and rate limiting.",stack:["React","Node.js","Express","MongoDB","Gemini"]},{problem:"Concurrent reservations can double-book scarce capacity; cancellations leave unused slots.",solution:"Transactional booking and temporary holds protect capacity; FIFO waitlists and atomic rescheduling manage changes.",engineering:"PostgreSQL locks and constraints, idempotency, Redis/BullMQ and transactional outbox.",stack:["TypeScript","PostgreSQL","Prisma","Redis","BullMQ"]},{problem:"Large collections of PDFs are difficult to search manually and generic answers may lack document evidence.",solution:"Extracts and chunks documents, embeds passages, retrieves relevant context and uses Gemini to generate document-aware answers.",engineering:"Semantic retrieval with FAISS and LangChain orchestration; the portfolio demo is local keyword retrieval only.",stack:["Python","LangChain","FAISS","Gemini","Streamlit"]}];
const extra=[
 ["StackAudit","stackaudit","AI spend","Spot unused seats in an AI subscription budget.","The audit collects subscriptions, seat counts and plan details. TypeScript rules compute the savings before Gemini summarizes the recommendations.","Separating the arithmetic from the written report keeps the figures reproducible.",["TypeScript","Zustand","Gemini"],"Estimate unused seats for a sample team paying ₹1,500 per seat each month.","M32 157h136M48 134V95h20v39M90 134V63h20v71M132 134V34h20v100"],
 ["ReachInbox","ReachInbox-Email-Job-Scheduler","Job queues","Schedule outbound email without keeping a browser tab open.","The Express API adds a delayed job to BullMQ. Redis holds the queue while workers handle delivery when the delay expires.","Delayed jobs keep delivery timing separate from the API request.",["TypeScript","BullMQ","Redis","Express"],"Preview a batch of five messages with a configurable interval. No emails are sent.","M25 57h150v93H25zM25 57l75 58 75-58"],
 ["Mini ERP + CRM","Mini-CRM-ERP","Operations","Manage customers, stock and delivery challans together.","A React dashboard connects customer and product records to challans. The Express API handles access and Prisma manages the records behind the dashboard.","Keeping the inventory and customer views together makes dispatches easier to trace.",["React","TypeScript","Prisma","Express"],"Simulate dispatching units from a sample inventory of 40.","M100 20l72 40v80l-72 40-72-40V60zM28 60l72 40 72-40M100 100v80M64 40l72 40"],
 ["Roadmap Portal","Feature-Request-Public-Roadmap-Portal","Product feedback","Turn requests and votes into a public product roadmap.","Users submit ideas, vote and discuss requests in threads. Administrators manage their status on a three-column Kanban board.","Role-based access separates community feedback from roadmap decisions.",["React","Express","MongoDB","Node.js"],"Vote for a sample feature and watch the ranking change. Click again to remove a vote.","M44 45h112M44 100h112M44 155h112M72 28v34M128 83v34M94 138v34"]
];
function sample(i,d){
 if(i===3){
  const votes=new Set(),names=["Calendar sync","Export CSV","Dark mode"];
  const buttons=names.map((name,k)=>{
   const b=document.createElement("button");b.textContent=name;
   b.onclick=()=>{votes.has(k)?votes.delete(k):votes.add(k);render()};
   d.append(b);return b;
  });
  const out=document.createElement("pre");d.append(out);
  function render(){
   buttons.forEach((b,k)=>b.setAttribute("aria-pressed",String(votes.has(k))));
   out.textContent=names.map((name,k)=>({name,n:4+Number(votes.has(k))})).sort((a,b)=>b.n-a.n).map(x=>x.name+" · "+x.n).join("\n");
  }
  render();return;
 }
 const [label,max,start]=[["Active seats out of 20",20,13],["Minutes between emails",30,5],["Units to dispatch",50,12]][i];
 d.innerHTML='<label>'+label+'<input type="range" min="'+(i===1?1:0)+'" max="'+max+'" value="'+start+'"></label><pre aria-live="polite"></pre>';
 const input=d.querySelector("input");
 input.oninput=()=>{
  const n=Number(input.value);
  d.querySelector("pre").textContent=[
   n+" active · "+(20-n)+" unused\nPotential monthly savings ₹"+((20-n)*1500).toLocaleString("en-IN"),
   n+" min interval\n"+Array.from({length:5},(_,j)=>new Date(Date.UTC(2026,0,1,9,j*n)).toISOString().slice(11,16)).join(" → "),
   n+" requested\n"+(n>40?"Blocked · insufficient stock":(40-n)+" remaining after dispatch")
  ][i];
 };
 input.oninput();
}
extra.forEach(([name,repo,area,summary,story,engineering,stack],i)=>{
 projects.push([name,summary,repo]);details.push({engineering,stack});demos.push(d=>sample(i,d));
 const card=document.createElement("article");card.className="exhibit";$("#exhibits").append(card);
});
const cards=[...document.querySelectorAll(".exhibit")];const progress=document.createElement("div");progress.className="scroll-progress";document.body.append(progress);const reduced=matchMedia("(prefers-reduced-motion: reduce)");const clamp=n=>Math.max(0,Math.min(1,n));const ease=t=>1-Math.pow(1-t,3);const counters=[...document.querySelectorAll(".count")];const hero=document.querySelector(".hero h1");hero.innerHTML='<span class="word"><span>ABDUL</span></span><em class="word"><span>HANNAN</span></em><span class="word"><span>DHERIWALA<span style="color:var(--accent)">.</span></span></span>'; 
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
stories.push(...extra.map(p=>[p[2],p[3],p[4],p[7]]));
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
art.push(...extra.map(p=>'<path d="'+p[8]+'"/>'));
const picker=document.createElement("dialog");
picker.id="finder";picker.setAttribute("aria-label","Project finder");
picker.innerHTML='<button class="dismiss">Close ×</button><h2>Explore projects</h2><input type="search" autofocus aria-label="Search by project or technology" placeholder="Search by project or technology"><button class="saved" aria-pressed="false">★ Saved only</button><div class="matches"></div>';
document.body.append(picker);
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem("ah-stars")||"[]"))}catch{}
const query=picker.querySelector("input"),only=picker.querySelector(".saved"),matches=picker.lastChild;
function results(){
 matches.replaceChildren();
 projects.forEach(([name,,repo],i)=>{
  if(only.getAttribute("aria-pressed")==="true"&&!saved.has(repo))return;
  const content=[name,...stories[i],...details[i].stack].join(" ").toLowerCase();
  if(!query.value.trim().toLowerCase().split(/\s+/).every(t=>content.includes(t)))return;
  const line=document.createElement("div"),go=document.createElement("button"),star=document.createElement("button");
  go.innerHTML=name+'<small>'+details[i].stack.join(" · ")+'</small>';
  go.onclick=()=>{picker.close();showProject(i)};
  star.textContent=saved.has(repo)?"★":"☆";star.setAttribute("aria-label","Save "+name);star.setAttribute("aria-pressed",String(saved.has(repo)));
  star.onclick=()=>{
   saved.has(repo)?saved.delete(repo):saved.add(repo);
   try{localStorage.setItem("ah-stars",JSON.stringify([...saved]))}catch{}
   results();
  };
  line.append(go,star);matches.append(line);
 });
 if(!matches.children.length)matches.textContent=only.getAttribute("aria-pressed")==="true"?"No saved matches. Turn off Saved only to see all projects.":"No matches. Try Redis, AI or React.";
}
function find(){
 if(document.querySelector("dialog[open]"))return;
 results();picker.showModal();query.select();
}
query.oninput=results;
query.onkeydown=e=>{if(e.key==="Enter")matches.querySelector("button")?.click()};
only.onclick=()=>{only.setAttribute("aria-pressed",String(only.getAttribute("aria-pressed")!=="true"));results()};
picker.firstChild.onclick=()=>picker.close();
const search=document.createElement("button");search.id="searchProjects";search.textContent="Find";search.title="Find projects (Ctrl or ⌘ + K)";search.onclick=find;
$("#sound").before(search);
const browse=document.createElement("button");browse.textContent="Browse all "+projects.length+" projects";browse.onclick=find;controls.append(browse);
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!document.querySelector("dialog[open]")){e.preventDefault();find()}
});
function showProject(i){
 caseView(i,modal.lastChild);
 const link=document.createElement("button");link.textContent="Copy project link";
 link.onclick=async()=>{
  const url=new URL(location.href);url.hash="case-"+projects[i][2];
  try{await navigator.clipboard.writeText(url.href);link.textContent="Copied ✓"}
  catch{const input=document.createElement("input");input.value=url.href;link.replaceWith(input);input.select()}
 };
 modal.lastChild.prepend(link);
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function linked(){
 const i=projects.findIndex(p=>location.hash==="#case-"+p[2]);
 if(i>=0)showProject(i);
}
modal.addEventListener("close",()=>{if(location.hash.startsWith("#case-"))history.replaceState(null,"",location.pathname+location.search+"#work")});
addEventListener("hashchange",linked);linked();
cards.forEach((c,i)=>{
 c.className="folio";
 c.style.setProperty("--tone",["#ff8756","#b1bcff","#b6dd83","#ffca63","#99edee","#f8a5c6","#dda6ff","#b5cd7a"][i]);
 c.innerHTML='<button aria-haspopup="dialog"><span class="print"><svg viewBox="0 0 200 200" aria-hidden="true">'+art[i]+'</svg></span><span class="caption"><small>0'+(i+1)+' / '+stories[i][0]+'</small><strong>'+projects[i][0]+'</strong><span>'+stories[i][1]+'</span><b>Case study & demo ↗</b></span></button>';
 c.firstChild.onclick=()=>showProject(i);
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
  controls.children[1].textContent="0"+(active+1)+" / 0"+cards.length;
  controls.firstChild.disabled=active===0;
  controls.children[2].disabled=active===cards.length-1;
 }
}
function jump(step){
 const dest=Math.max(0,Math.min(cards.length-1,current+step));
 scrollTo({top:scrollY+work.getBoundingClientRect().top+(work.offsetHeight-pin.offsetHeight)*dest/(cards.length-1),behavior:"smooth"});
}
controls.firstChild.onclick=()=>jump(-1);
controls.children[2].onclick=()=>jump(1);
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
  pre.textContent="HannanOS / guest\nCommands: about, skills, projects, open 1–8, resume, clear";
  form.onsubmit=e=>{
   e.preventDefault();
   const input=form.querySelector("input"),cmd=input.value.trim().toLowerCase();
   input.value="";
   if(cmd==="clear"){pre.textContent="";return}
   const replies={help:"about, skills, projects, open 1–8, resume, clear",about:"Abdul Hannan Dheriwala · B.Tech IT · Parul University · 2027",skills:"C++ · TypeScript · React · Node.js · PostgreSQL · Python · Gemini",projects:projects.map(([title],i)=>(i+1)+". "+title+" — "+stories[i][1]).join("\n")};
   let answer=Object.hasOwn(replies,cmd)?replies[cmd]:"Type help to see commands.";
   if(/^open [1-8]$/.test(cmd)){const i=Number(cmd.at(-1))-1;open("Projects");queueMicrotask(()=>$("#windows").lastChild.querySelectorAll(".shelf button")[i].click());answer="Opening "+projects[i][0]}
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

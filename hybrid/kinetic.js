(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const header=$("header");
function fit(){document.documentElement.style.setProperty("--bar",header.offsetHeight+"px")}
fit();new ResizeObserver(fit).observe(header);
const links=all("header nav a");
function highlight(){
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.4).pop()||links[0];
 const last=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 links.forEach(a=>a.toggleAttribute("data-active",a===(last?links.at(-1):active)));
}
addEventListener("scroll",highlight,{passive:true});highlight();
const appear=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;
 appear.unobserve(target);
 if(!reduced.matches)target.animate([{opacity:0,transform:"translateY(32px) rotate(-2deg)"},{opacity:1,transform:"none"}],{duration:700,delay:65*[...target.parentElement.children].indexOf(target),easing:"cubic-bezier(.18,.85,.2,1)",fill:"backwards"});
}));
all(".timeline article,.intro-grid>*,.tooltop>*,.links a,.mail,.buddy").forEach(el=>appear.observe(el));
const stacks=["Prisma · PostgreSQL · Gemini","React · Node.js · MongoDB","TypeScript · Redis · Prisma","Python · FAISS · LangChain","TypeScript · Zustand · Gemini","BullMQ · Redis · Express","React · Prisma · Express","React · MongoDB · Node.js"];
all(".folio button").forEach((b,i)=>{
 const tag=document.createElement("i");tag.textContent=stacks[i];b.querySelector(".caption b").before(tag);
 b.addEventListener("pointermove",e=>{
 if(reduced.matches)return;
 const r=b.getBoundingClientRect();b.style.setProperty("--x",e.clientX-r.left+"px");b.style.setProperty("--y",e.clientY-r.top+"px");
 });
});
$("#copyMail").onclick=async e=>{
 const b=e.currentTarget;
 try{await navigator.clipboard.writeText($("#email").textContent);b.textContent="Copied ✓"}
 catch{const range=document.createRange();range.selectNodeContents($("#email"));getSelection().removeAllRanges();getSelection().addRange(range);b.textContent="Press Ctrl+C"}
 setTimeout(()=>b.textContent="Copy email",2200);
};
const bot=$("#character"),head=$("#head"),eyes=$("#eyes");
let energy=100,grab=null;
function update(n){
 energy=clamp(n,0,100);$("#energy").value=energy;$("#level").value=energy+"%";
 $("#smile").setAttribute("d",energy<35?"M178 208Q200 185 222 208":"M178 193Q200 219 222 193");
 $("#character-status").textContent=energy<35?"Recharging… give me a second.":energy<100?"Hey! That tickles.":"Move closer, then tug my antenna.";
}
bot.onpointerdown=e=>{grab=e;bot.setPointerCapture(e.pointerId)};
bot.onpointermove=e=>{
 const r=bot.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 eyes.setAttribute("transform","translate("+x*26+" "+y*22+")");
 if(grab&&!reduced.matches)head.setAttribute("transform","translate("+clamp(e.clientX-grab.clientX,-35,35)+" "+clamp(e.clientY-grab.clientY,-24,30)+") rotate("+clamp(x*32,-15,15)+" 200 170)");
};
bot.onlostpointercapture=()=>{grab=null;head.removeAttribute("transform")};
bot.onpointerleave=()=>eyes.removeAttribute("transform");
bot.onclick=()=>{update(energy-24);if(!reduced.matches)bot.animate([{transform:"scale(.94)"},{transform:"scale(1.04)"},{transform:"none"}],350)};
setInterval(()=>{if(energy<100)update(energy+4)},500);
const groups={Languages:["C++","Java","Python","JavaScript","TypeScript","SQL"],Web:["React","Next.js","Node.js","Express","Tailwind"],Data:["PostgreSQL","MongoDB","Prisma","Redis"],AI:["Gemini","RAG","LangChain","FAISS"],Tools:["Git","Docker","AWS","Postman"]};
const colors=["#f7f5ec","#241f38","#14151c","#7045ff","#424252"];
const canvas=$("#physics"),ctx=canvas.getContext("2d");
let W,H,R,items=[],filter="All",drag=null,visible=false,raf=0,last=0,age=0;
function run(){if(visible&&!raf)raf=requestAnimationFrame(draw)}
function wake(){age=0;run()}
function reset(){
 const d=Math.min(devicePixelRatio,2);
 W=canvas.clientWidth;H=canvas.clientHeight;R=W<560?13:19;
 canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 items=[];drag=null;ctx.font="bold "+R+"px Arial";
 let x=8,y=43;
 Object.entries(groups).forEach(([key,names],g)=>{
 if(filter!=="All"&&filter!==key)return;
 names.forEach(name=>{
 const w=Math.ceil(ctx.measureText(name).width)+2*R;
 if(x+w>W){x=8;y+=2*R+5}
 items.push({name,g,x:x+w/2,y:y+R,w,vx:0,vy:0,a:0,spin:0});
 x+=w+6;
 });
 });
 $("#total").value=items.length+" SKILLS";wake();
}
for(const name of ["All",...Object.keys(groups)]){
 const b=document.createElement("button");b.textContent=name;b.setAttribute("aria-pressed",String(filter===name));
 b.onclick=()=>{filter=name;all("#filters button").forEach(t=>t.setAttribute("aria-pressed",String(t===b)));reset()};
 $("#filters").append(b);
}
function shake(){for(const p of items){p.vx=Math.random()*16-8;p.vy=-7-Math.random()*11;p.spin=Math.random()*.34-.17}wake()}
$("#shake").onclick=()=>{shake();age=-180};$("#reset-physics").onclick=reset;
function point(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
canvas.onpointerdown=e=>{
 const [x,y]=point(e);
 const p=items.slice().reverse().find(p=>{
 const dx=x-p.x,dy=y-p.y;
 return Math.abs(dx*Math.cos(p.a)+dy*Math.sin(p.a))<=p.w/2+4&&Math.abs(dy*Math.cos(p.a)-dx*Math.sin(p.a))<=R+4;
 });
 if(!p||drag)return;
 drag=p;drag.id=e.pointerId;drag.t=e.timeStamp;p.vx=p.vy=0;canvas.setPointerCapture(e.pointerId);wake();
};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const [x,y]=point(e),dt=Math.max(.6,(e.timeStamp-drag.t)/16);
 drag.vx=clamp((x-drag.x)/dt,-22,22);drag.vy=clamp((y-drag.y)/dt,-22,22);
 drag.x=x;drag.y=y;drag.t=e.timeStamp;
};
canvas.onlostpointercapture=e=>{if(drag&&drag.id===e.pointerId){if(e.timeStamp-drag.t>90)drag.vx=drag.vy=0;drag=null;wake();age=-150}};
function bounds(p){
 const a=R+Math.abs(Math.cos(p.a))*(p.w/2-R),b=R+Math.abs(Math.sin(p.a))*(p.w/2-R);
 if(p.x<a||p.x>W-a){p.vx*=-.55;p.x=clamp(p.x,a,W-a)}
 if(p.y<b+32||p.y>H-b){
 p.y=clamp(p.y,b+32,H-b);p.vy=Math.abs(p.vy)<1?0:-p.vy*.42;p.vx*=.91;p.spin*=.79;
 }
}
function collide(p,q){
 if(Math.abs(p.x-q.x)>(p.w+q.w)/2||Math.abs(p.y-q.y)>(p.w+q.w)/2)return;
 let best=4*R*R,nx=0,ny=0;
 for(const u of p.axes)for(const v of q.axes){
 const x=q.x+v[0]-p.x-u[0],y=q.y+v[1]-p.y-u[1],d=x*x+y*y;
 if(d<best){best=d;nx=x;ny=y}
 }
 if(best>=4*R*R)return;
 const len=Math.sqrt(best)||.001;
 nx/=len;ny=best?ny/len:1;
 const overlap=(2*R-len)/(drag===p||drag===q?1:2);
 const j=Math.max(0,((p.vx-q.vx)*nx+(p.vy-q.vy)*ny)*.62);
 if(p!==drag){p.x-=nx*overlap;p.y-=ny*overlap;p.vx-=nx*j;p.vy-=ny*j;p.spin+=nx*j*.006}
 if(q!==drag){q.x+=nx*overlap;q.y+=ny*overlap;q.vx+=nx*j;q.vy+=ny*j;q.spin-=nx*j*.006}
}
function step(dt){
 for(const p of items){
 if(p!==drag){p.vy+=.4*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.a+=p.spin*dt;p.spin*=.96;p.vx*=.995}
 bounds(p);
 const n=Math.ceil((p.w-2*R)/R);
 p.axes=Array.from({length:n+1},(_,i)=>{const t=(i/n-.5)*(p.w-2*R);return [Math.cos(p.a)*t,Math.sin(p.a)*t]});
 }
 for(let k=0;k<3;k++)for(let i=0;i<items.length;i++){
 for(let j=i+1;j<items.length;j++)collide(items[i],items[j]);
 bounds(items[i]);
 }
}
function draw(now){
 raf=0;if(!visible)return;
 const dt=clamp((now-last)/16.67,.15,2);last=now;
 if(!reduced.matches||drag||age!==0)step(dt);
 ctx.clearRect(0,0,W,H);ctx.textAlign="center";ctx.textBaseline="middle";
 for(const p of items){
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=colors[p.g];ctx.strokeStyle=p.g===2?"#927cff":"#ffffff70";
 ctx.beginPath();ctx.roundRect(-p.w/2,-R,p.w,2*R,R);ctx.fill();ctx.stroke();
 ctx.fillStyle=p.g?"white":"#101018";ctx.fillText(p.name,0,1);ctx.restore();
 }
 age+=dt;if(drag||(!reduced.matches&&age<420)||age<0)run();
}
new ResizeObserver(reset).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)run()}).observe(canvas);
reset();
})();

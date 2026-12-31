(() => {
  "use strict";
  const projects = {
    localshop: {title:"LocalShop-AI",category:"ai",url:"https://github.com/abdulHannan22/LocalShop-AI",problem:"Customers describe needs in natural language, while merchants must retain control over catalog accuracy and stock.",approach:"Gemini extracts structured intent; validated server-side ranking queries actual in-stock products. Tenant-scoped access controls protect merchant data.",features:"Merchant analytics cover inventory risk, checkout behavior, AI sessions, conversion, and unmatched demand. Razorpay payment links are test-mode and confirmation-gated.",lesson:"Treat LLM output as a suggestion, never as an authority over prices, stock, or database writes."},
    hiretrack:{title:"HireTrack 4.0",category:"fullstack",url:"https://github.com/abdulHannan22/HireTrack",problem:"Job applications, employer research, follow-ups, and outreach become fragmented across tools.",approach:"A React and Express dashboard connects a Kanban pipeline, public job-board scanning, Gemini drafting, and Gmail-linked outreach.",features:"CSV/XLSX company imports, application analytics, scheduled approved emails, rate limits, and user-reviewed application flows.",lesson:"Make automation auditable and require explicit approval for external actions."},
    slotsync:{title:"SlotSync v2.0",category:"backend",url:"https://github.com/abdulHannan22/SlotSync",problem:"Concurrent booking attempts can double-book scarce time slots; expired holds can leave inventory unused.",approach:"PostgreSQL row locks, uniqueness constraints, transactions, idempotency keys, temporary holds and FIFO waitlist recovery.",features:"Atomic rescheduling, Redis caching, BullMQ workers, a transactional event outbox, business analytics, and optional Gemini-assisted slot discovery.",lesson:"The database owns correctness; a cache or AI model must never decide who owns a slot."},
    multipdf:{title:"Multi-PDF Q&A",category:"ai",url:"https://github.com/abdulHannan22/MultiPDF_QA",problem:"Finding and comparing relevant facts across large PDF collections is slow.",approach:"PyPDF2 text extraction, chunking, Gemini embeddings, FAISS semantic retrieval, and LangChain-grounded generation.",features:"Multi-document upload and a Streamlit Q&A interface with context retrieval.",lesson:"Retrieval quality and source relevance are as important as the generation model."}
  };
  const cards = [...document.querySelectorAll(".lab-project")];
  const dialog = document.getElementById("lab-detail");
  const title = document.getElementById("lab-detail-title");
  const detail = document.getElementById("lab-detail-body");
  const source = document.getElementById("lab-detail-source");
  const copy = document.getElementById("lab-copy");
  let activeProject = "localshop";
  const safeShow = (node) => { if (node && !node.open && typeof node.showModal === "function") node.showModal(); };
  document.querySelectorAll("[data-lab-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.labFilter;
      document.querySelectorAll("[data-lab-filter]").forEach(b => b.setAttribute("aria-pressed",String(b===button)));
      cards.forEach(card => { card.hidden = category !== "all" && card.dataset.category !== category; });
    });
  });
  document.querySelectorAll("[data-lab-open]").forEach(button => button.addEventListener("click", () => {
    const key=button.dataset.labOpen,project=projects[key];
    if (!project) return;
    activeProject=key; title.textContent=project.title;
    detail.replaceChildren();
    [["The challenge",project.problem],["How I approached it",project.approach],["What I built",project.features],["Engineering takeaway",project.lesson]].forEach(([label,description])=>{
      const h=document.createElement("h4");h.textContent=label;
      const p=document.createElement("p");p.textContent=description;
      detail.append(h,p);
    });
    source.href=project.url;
    safeShow(dialog);
  }));
  document.getElementById("lab-dialog-close")?.addEventListener("click",()=>dialog.close());
  dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  copy?.addEventListener("click",async()=>{
    const url=projects[activeProject].url;
    try { await navigator.clipboard.writeText(url); copy.textContent="Copied!"; }
    catch { copy.textContent="Open GitHub link →"; }
    setTimeout(()=>copy.textContent="Copy project link",1700);
  });
  const log=document.getElementById("lab-terminal-log");
  const input=document.getElementById("lab-input");
  const commands={
    help:"Available: help · projects · skills · about · contact · clear",
    projects:"01 LocalShop-AI  |  02 HireTrack 4.0\n03 SlotSync v2.0 | 04 Multi-PDF Q&A\nTip: click a project card to inspect the engineering story.",
    skills:"React · TypeScript · Node.js · Express · PostgreSQL · MongoDB\nPrisma · Redis · Python · RAG · LangChain · FAISS · Gemini",
    about:"Abdul Hannan Dheriwala · B.Tech IT (2027) · Vadodara\nInterests: Backend, full stack, reliable systems, applied AI.",
    contact:"Email: abdulhannandheriwala@gmail.com\nGitHub: github.com/abdulHannan22\nLinkedIn: linkedin.com/in/abdulhannan-dheriwala-205506274"
  };
  const write=(line)=>{
    const el=document.createElement("div");el.textContent=line;
    log.append(el);log.scrollTop=log.scrollHeight;
  };
  document.getElementById("lab-terminal-form")?.addEventListener("submit",event=>{
    event.preventDefault();
    const cmd=input.value.trim().toLowerCase();input.value="";
    if (!cmd)return;
    if (cmd==="clear"){log.replaceChildren();return;}
    write("> "+cmd+"\n"+(commands[cmd]||"Unknown command. Try help."));
  });
  const commandButton=document.getElementById("lab-command-button");
  const terminal=document.getElementById("lab-terminal");
  const focusTerminal=()=>{
    terminal?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"center"});
    setTimeout(()=>input?.focus({preventScroll:true}),250);
  };
  commandButton?.addEventListener("click",focusTerminal);
  window.addEventListener("keydown",event=>{
    const editable = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"") || document.activeElement?.isContentEditable;
    if ((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();if(dialog?.open)dialog.close();focusTerminal();}
    else if(event.key==="/"&&!editable&&!dialog?.open){event.preventDefault();focusTerminal();}
  });
})();

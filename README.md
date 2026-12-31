# Abdul Hannan Dheriwala — Interactive Engineering Portfolio

A minimal, editorial portfolio with a **developer-first interactive project lab**. Built with HTML, CSS and vanilla JavaScript, preserving the original GSAP/Lenis motion system while adding experiences that visitors actively control.

## Try it

**Start locally:** open `portfolio.html` in a browser, or run a static server such as `python -m http.server 5500` and visit `http://localhost:5500/portfolio.html`.

**Vercel:** the existing `vercel.json` routes the root URL to `portfolio.html`. If a Vercel project is connected to `main`, pushing changes can trigger its deployment.

## New: Engineering Lab

- **Filterable project explorer:** All / AI + LLMs / Backend / Full Stack.
- **Engineering case studies:** Each project opens a native, keyboard-accessible dialog explaining the problem, solution, shipped features and key engineering takeaway.
- **Developer console:** Type `help`, `projects`, `skills`, `about`, `contact` or `clear`; shortcut **Ctrl/Cmd + K** or **/** opens it.
- **Quick GitHub actions:** Open each repository or copy its link.
- **Adaptive UI:** Touch-friendly responsive cards, keyboard navigation and reduced-motion-aware feedback.

### Featured projects

| Project | Engineering themes |
| --- | --- |
| [LocalShop-AI](https://github.com/abdulHannan22/LocalShop-AI) | Gemini intent extraction, SQL-backed commerce, multi-tenant merchants, inventory and analytics |
| [HireTrack 4.0](https://github.com/abdulHannan22/HireTrack) | Job discovery, Kanban workflows, Gemini drafting, outreach approval and delivery |
| [SlotSync v2.0](https://github.com/abdulHannan22/SlotSync) | Concurrency-safe reservations, waitlists, Redis/BullMQ and operational analytics |
| [Multi-PDF Q&A](https://github.com/abdulHannan22/MultiPDF_QA) | RAG, LangChain, FAISS, Gemini and Streamlit |

## Structure

- `portfolio.html`: original page plus interactive project lab
- `app.css`: original visual design and responsive layouts
- `app.js`: GSAP + Lenis transitions, menus and section navigation
- `interactive.css`: new engineering lab, project cards, dialog and console
- `interactive.js`: filters, case-study data, commands and interactions
- `js/`: existing pinned frontend libraries
- `assests/`: legacy images and resume (folder name retained for compatibility)
- `vercel.json`: static root rewrite

## Ideas for the next iteration

1. **Architecture playground:** Interactive diagrams showing request journeys and failure scenarios for SlotSync and LocalShop-AI.
2. **Real project demos:** Safe sandbox versions, with synthetic data and no production credentials.
3. **Project comparison dashboard:** Switch between throughput, latency, reliability and UX considerations, with real benchmark evidence.
4. **Custom visual identity:** High-quality 3D mini-workshop or clickable workspace with a lightweight fallback.
5. **Recruiter view:** A one-click condensed presentation of impact, core skills, resume and project case studies.

> **Note:** Case studies describe repository-documented features. This static site does not run your project backends or connect to an LLM itself. No fictional usage metrics or autonomous AI chat are displayed.

## Deployment

Import `abdulHannan22/portfolio-sample` into Vercel as a static site. With Git integration, updates to the selected production branch can deploy automatically. Confirm the deployment URL and preview before sharing.

## Accessibility and performance

Buttons are real controls rather than decorative hover targets, case studies use native `dialog`, and the developer console runs locally with no API keys. Keep project images optimized and check mobile layouts, reduced motion and keyboard focus during production review.

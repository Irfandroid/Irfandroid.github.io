export type CaseStudy = {
  slug: string;
  title: string;
  year: string;
  role: string;
  stack: string;
  summary: string;
  problem: string;
  build: string;
  result: string;
  image: string;
  alt: string;
  heroImage?: string;
  demo?: string;
  source?: string;
  links?: { label: string; href: string }[];
  seed?: string;
  color?: boolean;
};

export const profile = {
  name: "Muhamad Irfan Afriyansyah",
  shortName: "Irfan Afriyansyah",
  role: "Front-End Developer",
  city: "Tangerang, Indonesia",
  email: "mirfana141@gmail.com",
  github: "https://github.com/Irfandroid",
  githubLabel: "github.com/Irfandroid",
  linkedin: "https://linkedin.com/in/muhirfanaf",
  linkedinLabel: "linkedin.com/in/muhirfanaf",
  portfolio: "https://irfandroid.github.io",
  portfolioLabel: "irfandroid.github.io",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tint",
    title: "Tint",
    year: "2026",
    role: "Front-end, color tooling",
    stack: "React, TypeScript, CSS",
    summary:
      "A palette lab: one seed color becomes a ten-step scale, light and dark tokens, and a contrast report.",
    problem:
      "Teams pick a brand color and then invent tints by hand. The result rarely survives both themes or a real contrast check.",
    build:
      "The seed is converted to HSL, expanded into ten steps, and used to tint the neutrals. Light and dark roles are mapped, WCAG contrast is computed for every preview pair, and Copy exports :root and .dark variables.",
    result:
      "Everything is deterministic and client-side. Change the seed and the scale, tokens, preview, and contrast ratios move together; the palette math is tested against four presets.",
    image: "/img/case-tint.jpg",
    alt: "Tint palette lab with a clay seed, ten color steps, and a component preview",
    demo: "/demos/tint",
    source: "https://github.com/Irfandroid/tint",
    seed: "#B4552D",
  },
  {
    slug: "ai-lab",
    title: "AI Portfolio Lab",
    year: "2026",
    role: "AI engineering, evaluation",
    stack:
      "Python, LangGraph, FastMCP, OpenAI Agents SDK, CrewAI, smolagents, Google ADK, PyTorch",
    summary:
      "Twelve AI projects, each in its own repository with a web app: AutoML, agents, MCP, agentic RAG, distributed training, and production guards.",
    problem:
      "AI portfolio projects usually stop at a notebook or a happy-path demo. The hard parts are the ones that decide whether a system can ship: verification, failure paths, evaluation, and a test suite that runs without a paid API key.",
    build:
      "Twelve standalone repositories, each with its own FastAPI page, tests, and README. A shared labkit supplies a deterministic OpenAI-compatible server, JSONL tracing, guardrails, and a golden-case eval runner. Agent projects use the real frameworks (LangGraph, FastMCP, OpenAI Agents SDK, CrewAI, smolagents, Google ADK) against the local endpoint. Classic ML projects keep their metrics, thresholds, and reason codes in checked-in reports.",
    result:
      "68 tests pass across the twelve repositories, including one web-app test per project. Credit approval reaches 0.892 test AUC with a 7.9% rejected rate at 80% capacity; the guardrail suite passes 11 of 11 cases at a 2.77 ms median; two-process PyTorch training reports identical weight checksums at 2,010 samples per second.",
    image: "/img/work-ai-lab.jpg",
    alt: "AI Portfolio Lab dashboard with twelve projects, four result metrics, and pass states",
    heroImage: "/img/case-ai-lab.jpg",
    source: "https://github.com/Irfandroid/ai-portfolio-lab",
    links: [
      { label: "01 Blood AutoML", href: "https://github.com/Irfandroid/ai-lab-blood-donation" },
      { label: "02 Credit approval", href: "https://github.com/Irfandroid/ai-lab-credit-approval" },
      { label: "03 Stock enrichment", href: "https://github.com/Irfandroid/ai-lab-stock-enrichment" },
      { label: "04 LangGraph agent", href: "https://github.com/Irfandroid/ai-lab-langgraph-agent" },
      { label: "05 Agentic RAG", href: "https://github.com/Irfandroid/ai-lab-agentic-rag" },
      { label: "06 MCP server", href: "https://github.com/Irfandroid/ai-lab-mcp-server" },
      { label: "07 OpenAI Agents", href: "https://github.com/Irfandroid/ai-lab-openai-agents" },
      { label: "08 CrewAI", href: "https://github.com/Irfandroid/ai-lab-crewai" },
      { label: "09 smolagents", href: "https://github.com/Irfandroid/ai-lab-smolagents" },
      { label: "10 PyTorch DDP", href: "https://github.com/Irfandroid/ai-lab-pytorch-ddp" },
      { label: "11 Production guards", href: "https://github.com/Irfandroid/ai-lab-production-guards" },
      { label: "12 Google ADK", href: "https://github.com/Irfandroid/ai-lab-google-adk" },
    ],
    color: true,
  },
  {
    slug: "loom",
    title: "Loom",
    year: "2026",
    role: "Front-end, interaction design",
    stack: "React, TypeScript, CSS",
    summary:
      "A concept storefront for six songket archive pieces, with a cart that survives a reload.",
    problem:
      "Carts break in familiar places: hidden totals, unclear quantities, empty states with no way back, and drawers that trap keyboard users.",
    build:
      "Six lots, add and remove, quantity controls, subtotal, free shipping, total, an empty state, localStorage, and a focus-trapped drawer that follows the WAI-ARIA dialog pattern. Prices are sample data and labeled.",
    result:
      "The cart persists across reloads, every state is reachable with the keyboard, and the drawer shows the full total before checkout. No backend, no payment.",
    image: "/img/work-loom.jpg",
    alt: "Loom storefront with six songket lots and a cart drawer",
    heroImage: "/img/case-loom.jpg",
    demo: "/demos/loom",
    source: "https://github.com/Irfandroid/loom",
    color: true,
  },
  {
    slug: "motif-explorer",
    title: "Motif Explorer",
    year: "2026",
    role: "Front-end, interaction design",
    stack: "React, TypeScript, CSS",
    summary:
      "A keyboard-friendly gallery for 18 songket motifs: ten generated by a GAN, eight dataset photos.",
    problem:
      "Reviewing GAN output usually means opening a folder of files. I wanted one place to compare seeds and interpolation values without losing the textile context.",
    build:
      "A searchable, filterable grid with a dialog viewer. Arrow keys move between motifs, Escape closes, and focus returns to the card that opened it. Empty results and the no-match state are designed, not skipped.",
    result:
      "The gallery runs on the same data as the thesis. It is a live demo visitors can use without leaving the portfolio, on desktop or phone.",
    image: "/img/work-motif.jpg",
    alt: "Motif Explorer gallery with search, filters, and a grid of songket motifs",
    heroImage: "/img/case-motif.jpg",
    demo: "/demos/motif-explorer",
    source:
      "https://github.com/Irfandroid/motif-explorer",
  },
  {
    slug: "components",
    title: "Component Lab",
    year: "2026",
    role: "Front-end, accessibility",
    stack: "React, TypeScript, CSS",
    summary:
      "A small lab for the states that usually get missed: disabled buttons, invalid fields, switches, segmented controls, and a streaming answer panel.",
    problem:
      "Component demos tend to show the happy path. Disabled, invalid, and success states are where real users get stuck, and where most demos stop.",
    build:
      "Every control works: the counter disables at zero, the email field validates on submit, the switch exposes aria-checked, and the text size control updates a live sample. The answer panel simulates latency, streaming, stop, error, and retry in a fixed-height block, with sample sources after the stream ends.",
    result:
      "Visitors can test the states in the browser instead of reading about them. The page also lists the four rules this site follows for forms, states, and touch targets.",
    image: "/img/work-komponen.jpg",
    alt: "Component lab with counter buttons, an email field, and a notification switch",
    heroImage: "/img/case-components.jpg",
    demo: "/demos/components",
    source:
      "https://github.com/Irfandroid/component-lab",
  },
  {
    slug: "dataset-explorer",
    title: "Dataset Explorer",
    year: "2026",
    role: "Front-end, data tooling",
    stack: "HTML, CSS, JavaScript, Web APIs",
    summary:
      "A CSV and TSV explorer that profiles columns, charts trends, and previews rows without uploading the file.",
    problem:
      "Sales data lived in spreadsheets. Readers needed profiling and charts without installing Python or Power BI, and without sending private files to a server.",
    build:
      "A hand-written parser with delimiter detection, quoted values, and newlines. Type inference for numbers, dates, categories, and text. Charts and tables built with DOM APIs, no framework and no runtime dependencies. Tests use node:test.",
    result:
      "The sample has 420 rows and 8 columns; the app accepts files up to 10 MB and 50,000 rows, with zero third-party requests. The sample data is synthetic and labeled on the page.",
    image: "/img/work-dataset.jpg",
    alt: "Dataset Explorer showing dataset summary and column profiles",
    heroImage: "/img/case-dataset.jpg",
    demo: "/demos/dataset-explorer/index.html",
    source: "https://github.com/Irfandroid/dataset-analis",
  },
  {
    slug: "brief",
    title: "Brief",
    year: "2026",
    role: "Front-end, form flow",
    stack: "React, TypeScript, CSS",
    summary:
      "A four-step project brief with per-step validation, a review, draft recovery, and a local success state.",
    problem:
      "Long forms fail in the details: errors that only appear on submit, lost drafts, and steps that never say what is missing.",
    build:
      "Four steps with inline validation, an error summary, focus to the first invalid field, a review with edit links, a localStorage draft, and a success state. No backend.",
    result:
      "The flow is keyboard operable, a draft survives a reload, and the final state is explicit about being a demo. No data leaves the browser.",
    image: "/img/work-brief.jpg",
    alt: "Brief four-step form with a navy panel and a cream form",
    heroImage: "/img/case-brief.jpg",
    demo: "/demos/brief",
    source: "https://github.com/Irfandroid/brief",
    color: true,
  },
  {
    slug: "circle",
    title: "Circle",
    year: "2026",
    role: "Front-end, feed interaction",
    stack: "React, TypeScript, CSS",
    summary:
      "A local-first social feed: post, like, comment, filter, and follow, with everything kept in the browser.",
    problem:
      "Social UIs are mostly state: optimistic likes, comment threads, empty filters, and a feed that has to survive a reload.",
    build:
      "A seeded feed, a composer with a 280-character counter, optimistic like and comment updates, a follow rail, All and Following filters, and localStorage persistence that falls back to seed data.",
    result:
      "Posting, liking, commenting, and following survive reloads; filters have explicit empty states; the feed works at 360px with full keyboard control.",
    image: "/img/work-circle.jpg",
    alt: "Circle feed with a composer, post list, and following rail",
    heroImage: "/img/case-circle.jpg",
    demo: "/demos/circle/",
    source: "https://github.com/Irfandroid/circle",
    color: true,
  },
  {
    slug: "kios",
    title: "Kios",
    year: "2026",
    role: "Front-end, checkout flow",
    stack: "React, TypeScript, CSS",
    summary:
      "A storefront and three-step checkout for sample editions, with cart persistence and field-level validation.",
    problem:
      "Checkout demos often stop at the cart. The hard parts are quantities, totals, validation, and a clear end state.",
    build:
      "Eight sample works with search and filters, a persisted cart drawer, quantity and remove controls, flat shipping math, and contact, shipping, and review steps with inline errors and focus to the first invalid field.",
    result:
      "A demo order can be placed end to end, the cart clears, and the confirmation says plainly that nothing was charged or shipped. Keyboard and 390px checks pass.",
    image: "/img/work-kios.jpg",
    alt: "Kios storefront with an oversized headline and sample edition catalogue",
    heroImage: "/img/case-kios.jpg",
    demo: "/demos/kios/",
    source: "https://github.com/Irfandroid/kios",
    color: true,
  },
  {
    slug: "reel",
    title: "Reel",
    year: "2026",
    role: "Front-end, media catalogue",
    stack: "React, TypeScript, CSS",
    summary:
      "A film catalogue with search, genre filters, a watchlist, and a keyboard-accessible detail dialog.",
    problem:
      "Catalogue UIs need to stay fast and legible with dense metadata, filters, empty results, and a detail view that does not lose the user's place.",
    build:
      "Twelve sample films with CSS poster art, title and director search, genre chips, a persisted watchlist, and a focus-trapped dialog that returns focus to the card that opened it.",
    result:
      "Filters and watchlist survive reloads; the dialog closes on Escape; mobile drops to two columns with no overflow.",
    image: "/img/work-reel.jpg",
    alt: "Reel film catalogue with dark cinema styling and poster grid",
    heroImage: "/img/case-reel.jpg",
    demo: "/demos/reel/",
    source: "https://github.com/Irfandroid/reel",
    color: true,
  },
  {
    slug: "relay",
    title: "Relay",
    year: "2026",
    role: "Front-end, local-first state",
    stack: "React, TypeScript, CSS, Web APIs",
    summary:
      "A messaging UI that syncs across open browser tabs with BroadcastChannel, keeping history locally.",
    problem:
      "Messaging feels broken when state is stale across tabs. A demo can still show real-time behavior without a backend.",
    build:
      "Four conversations with unread counts, a thread view, Enter to send and Shift+Enter for a newline, a BroadcastChannel sync layer, localStorage history, and a storage fallback.",
    result:
      "Messages sent in one tab appear in another; unread counts update on open; mobile switches from list to thread with a back action.",
    image: "/img/work-relay.jpg",
    alt: "Relay two-pane messaging interface with conversation list and thread",
    heroImage: "/img/case-relay.jpg",
    demo: "/demos/relay/",
    source: "https://github.com/Irfandroid/relay",
    color: true,
  },
  {
    slug: "slate",
    title: "Slate",
    year: "2026",
    role: "Front-end, editor",
    stack: "React, TypeScript, CSS",
    summary:
      "A markdown notes app with live preview, search, local persistence, and .md export.",
    problem:
      "Note apps need an editor that does not fight the writer: clear focus, safe rendering, and a library that stays out of the way.",
    build:
      "A three-pane desktop layout, note CRUD with confirmation, search, a hand-written markdown renderer that returns React nodes, localStorage persistence, keyboard shortcuts, and Blob export.",
    result:
      "Notes survive reloads, preview covers headings, lists, code, and links without raw HTML, and mobile toggles between write and preview.",
    image: "/img/work-slate.jpg",
    alt: "Slate three-pane markdown editor with library, editor, and preview",
    heroImage: "/img/case-slate.jpg",
    demo: "/demos/slate/",
    source: "https://github.com/Irfandroid/slate",
    color: true,
  },
];

export const cvProjects = [
  {
    slug: "ai-lab",
    title: "AI Portfolio Lab",
    year: "2026",
    stack:
      "Python, LangGraph, FastMCP, OpenAI Agents SDK, CrewAI, smolagents, Google ADK, PyTorch",
    summary:
      "Twelve tested AI projects, each in its own repository with a web app: AutoML, LangGraph and CrewAI agents, agentic RAG with citations, an MCP server, distributed training, and a guardrail plus eval layer. 68 tests run offline against local model servers.",
    href: "",
    repo: "https://github.com/Irfandroid/ai-portfolio-lab",
  },
  {
    slug: "tint",
    title: "Tint",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Seed-to-token palette lab with ten steps, WCAG contrast checks, and CSS copy.",
    href: "/demos/tint",
    repo: "https://github.com/Irfandroid/tint",
  },
  {
    slug: "loom",
    title: "Loom",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Concept storefront with a persistent cart, quantity controls, and a focus-trapped drawer.",
    href: "/demos/loom",
    repo: "https://github.com/Irfandroid/loom",
  },
  {
    slug: "brief",
    title: "Brief",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Four-step project brief with inline validation, a review, draft recovery, and a local success state.",
    href: "/demos/brief",
    repo: "https://github.com/Irfandroid/brief",
  },
  {
    slug: "motif-explorer",
    title: "Motif Explorer",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Searchable gallery for 10 GAN outputs and 8 dataset photos, with filters, a keyboard dialog, and empty states.",
    href: "/demos/motif-explorer",
    repo: "https://github.com/Irfandroid/motif-explorer",
  },
  {
    slug: "dataset-explorer",
    title: "Dataset Explorer",
    year: "2026",
    stack: "HTML, CSS, JavaScript, Web APIs",
    summary:
      "Client-side CSV and TSV explorer with type inference, charts, and a 420-row sample. No framework and no dependencies.",
    href: "/demos/dataset-explorer/index.html",
    repo: "https://github.com/Irfandroid/dataset-analis",
  },
  {
    slug: "circle",
    title: "Circle",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Local-first social feed with composer, likes, comments, filters, and a following rail.",
    href: "/demos/circle/",
    repo: "https://github.com/Irfandroid/circle",
  },
  {
    slug: "kios",
    title: "Kios",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Storefront with search, cart, and a validated three-step checkout ending in a demo order.",
    href: "/demos/kios/",
    repo: "https://github.com/Irfandroid/kios",
  },
  {
    slug: "reel",
    title: "Reel",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Film catalog with search, genre filters, watchlist, and a keyboard-accessible detail dialog.",
    href: "/demos/reel/",
    repo: "https://github.com/Irfandroid/reel",
  },
  {
    slug: "relay",
    title: "Relay",
    year: "2026",
    stack: "React, TypeScript, CSS, Web APIs",
    summary:
      "Local-first messaging UI that syncs messages across browser tabs with BroadcastChannel.",
    href: "/demos/relay/",
    repo: "https://github.com/Irfandroid/relay",
  },
  {
    slug: "slate",
    title: "Slate",
    year: "2026",
    stack: "React, TypeScript, CSS",
    summary:
      "Markdown notes with live preview, search, local persistence, and .md export.",
    href: "/demos/slate/",
    repo: "https://github.com/Irfandroid/slate",
  },
];

export const practices = [
  {
    label: "Accessible",
    body: "Keyboard paths, AA contrast, and ARIA only where native HTML cannot carry the state.",
  },
  {
    label: "Fast",
    body: "Small bundles, sized images, and animation only where it explains a change.",
  },
  {
    label: "Maintainable",
    body: "Small components, explicit types, and CSS that does not pile up in one file.",
  },
];

export const skills = [
  {
    label: "core front-end",
    items: "React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, CSS transitions",
  },
  {
    label: "state and data",
    items: "REST APIs, async UI states, form validation, component patterns, Supabase",
  },
  {
    label: "tooling and quality",
    items: "Vite, Git, Docker, nginx, WCAG, Core Web Vitals, browser DevTools",
  },
  {
    label: "data and ml",
    items:
      "Python, Pandas, NumPy, scikit-learn, PyTorch, LangGraph, RAG, MCP, agent evaluation, Power BI, SQL",
  },
];

export const experience = [
  {
    role: "Machine Learning Intern",
    org: "FlyRank AI",
    place: "Remote",
    period: "Jun 2026 - Present",
    points: [
      "Build and evaluate Python machine learning models for an organic growth product.",
      "Prepare training data and report experiment results to the ML team.",
    ],
  },
  {
    role: "Data Annotator",
    org: "Thoth AI",
    place: "Jakarta, contract",
    period: "Jun 2025 - Present",
    points: [
      "Annotate image and document datasets used to train and evaluate models.",
      "Run quality checks so label consistency meets project targets.",
      "Report edge cases and gaps in the annotation guide to the project lead.",
    ],
  },
  {
    role: "Robotics / AI Trainer, Internship",
    org: "PT Racer Robotics Indonesia",
    place: "South Tangerang",
    period: "Oct 2022 - Apr 2023",
    points: [
      "Taught computer vision and path planning basics to students from kindergarten to high school.",
      "Trained models with Python and TensorFlow using MRT and Pictoblox kits.",
    ],
  },
];

export const education = {
  school: "Universitas Pamulang",
  degree: "BSc Computer Science (S.Kom)",
  period: "2019 - 2024",
  gpa: "GPA 3.53 / 4.00",
  thesis:
    "Thesis: generating traditional Indonesian songket motifs with a Generative Adversarial Network (StyleGAN2-ADA).",
};

export const certifications = [
  { title: "Intermediate Deep Learning", issuer: "Digital Talent Scholarship", year: "2025" },
  { title: "Fundamental Deep Learning", issuer: "Digital Talent Scholarship", year: "2025" },
  { title: "AI Engineer for Milenial", issuer: "Digital Talent Scholarship", year: "2025" },
  { title: "Generative AI & Concepts", issuer: "Alibaba Cloud", year: "2025" },
  { title: "Platform for AI (PAI)", issuer: "Alibaba Cloud", year: "2025" },
  { title: "AWS re/Start Batch 10", issuer: "Orbit Future Academy", year: "2024" },
];

export const skillGroups = [
  {
    label: "front-end",
    items: "HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS, Vite",
  },
  {
    label: "web",
    items: "Git, Docker, nginx, REST APIs, Supabase, responsive and accessible UI",
  },
  {
    label: "data",
    items:
      "Python, Pandas, NumPy, scikit-learn, PyTorch, LangGraph, RAG, MCP, agent evaluation, Power BI, SQL",
  },
];

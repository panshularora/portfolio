export const person = {
  name: "Panshul Arora",
  short: "Panshul",
  role: "AI / GenAI Systems · LLMs & RAG · Python Backend",
  location: "Chennai, India",
  school: "SRM Institute of Science and Technology",
  degree: "B.Tech Cybersecurity",
  years: "2024 — 2028",
  cgpa: "9.05",
  year: "3rd year",
  email: "panshularora2@gmail.com",
  github: "https://github.com/panshularora",
  githubHandle: "panshularora",
  linkedin: "https://www.linkedin.com/in/panshul-arora-bab97230a/",
  resume: "/resume",
  sentence:
    "Production AI & GenAI systems. Robust LLM pipelines, RAG with verified citations, ML/DL modeling & Python backend architecture.",
  availability:
    "Open to roles & research in AI, GenAI, LLMs & RAG · ML/DL · Python Backend · Tech Consulting.",
  serial: "PA-905 / CHN / 2026",
  updated: "23 Sep 2026",
  updatedIso: "2026-09-23",
};

export type PipelineStage = {
  id: string;
  label: string;
  detail: string;
};

export type System = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  featured: boolean;
  outcome: string;
  summary: string;
  stack: string[];
  repo?: string;
  live?: string;
  stages: PipelineStage[];
  constraints: string[];
  failures: string[];
  measured: string[];
  redo: string;
};

export const systems: System[] = [
  {
    slug: "neuroread",
    name: "NeuroRead",
    kind: "assistive LLM system",
    year: "2026",
    featured: true,
    outcome: "WiCyS hackathon winner — 1st of 200+ teams.",
    summary:
      "Adaptive reading platform for dyslexic learners. Simplifies text with LLaMA 3.3 via Groq, reads it back word-by-word with phoneme colouring, and updates skill estimates after every answer using Bayesian Knowledge Tracing, IRT, and SM-2.",
    stack: ["React", "FastAPI", "Groq", "LLaMA 3.3", "Qwen 72B", "BKT", "Zustand"],
    repo: "https://github.com/panshularora/NEUROREAD",
    live: "https://neuroread-final-main-everyhting.vercel.app",
    stages: [
      { id: "in", label: "ingest", detail: "Paste or OCR any dense passage." },
      { id: "val", label: "validate", detail: "Multi-stage LLaMA 3.3 check for semantic fidelity." },
      { id: "sim", label: "simplify", detail: "Rewrite at the reader's level without dropping meaning." },
      { id: "adapt", label: "adapt", detail: "BKT / IRT update P(know) after each exercise." },
      { id: "review", label: "review", detail: "SM-2 queue surfaces only skills about to decay." },
    ],
    constraints: [
      "Hackathon clock, still needed a usable accessibility panel.",
      "Groq rate limits — async inference, cache, and fallback routing.",
      "Simplification had to stay faithful; 95%+ semantic fidelity was the bar.",
    ],
    failures: [
      "A fluent rewrite is not a correct rewrite — needed a second model pass.",
      "Chrome extension path burned API calls until Qwen 72B ran on-device simplification.",
    ],
    measured: [
      "1st / 200+ teams, WiCyS.",
      "95%+ semantic fidelity on the validation pipeline.",
      "pytest coverage on BKT and simplification paths.",
    ],
    redo: "Ship a labeled eval set of source/simplified pairs and expose the judge JSON in the UI by default.",
  },
  {
    slug: "contextmind",
    name: "ContextMind",
    kind: "research RAG assistant",
    year: "2026",
    featured: true,
    outcome: "Hybrid retrieval with Cohere reranking — up to 40% fewer irrelevant chunks in session.",
    summary:
      "Multi-source research assistant. Ingests PDFs, URLs, and transcripts, retrieves with BM25 plus vectors in Pinecone, reranks with Cohere, and streams answers with inline citations through a FastAPI and LangChain memory loop.",
    stack: ["LangChain", "LlamaIndex", "Pinecone", "Cohere", "FastAPI", "React"],
    stages: [
      { id: "in", label: "ingest", detail: "PDFs, URLs, and transcripts land in one corpus." },
      { id: "mix", label: "retrieve", detail: "Hybrid BM25 and semantic search, then Cohere rerank." },
      { id: "cite", label: "cite", detail: "Answers stream with the source chunk still attached." },
      { id: "talk", label: "remember", detail: "LangChain memory keeps a multi-turn session coherent." },
    ],
    constraints: [
      "Reranking helps only if the first-stage set actually contains the answer.",
      "Citation display has to survive token streaming, not appear after the fact.",
    ],
    failures: [
      "Semantic-only retrieval pulled adjacent sections that sounded right and were wrong.",
    ],
    measured: [
      "Cohere rerank cut irrelevant context by up to 40% against the hybrid baseline in session.",
      "Deployed on Render with a React client and inline citations.",
    ],
    redo: "Publish the eval queries and the before/after chunk lists, not just the 40% line.",
  },
  {
    slug: "aiswarm",
    name: "AI Swarm",
    kind: "distributed inference system",
    year: "2026",
    featured: true,
    outcome: "HackSummit 7.0 winner (1st of 500+ teams) — heals mid-answer in 13 s when a node drops.",
    summary:
      "Hack Summit 7.0 (Team SE7EN). Splits a transformer layer-by-layer across any browser-capable device over WebRTC — no install, no Python, no CUDA. An ILP scheduler places layers by measured compute cost and RTT, not pledged memory. If a worker leaves mid-answer the room re-plans, recruits a standby device, and replays the dropped tokens. Measured: 4.99 tok/s, 63.6 ms median lap, bit-exact output vs a single-device reference. 295 passing tests.",
    stack: ["WebRTC", "WebGPU", "JavaScript", "SmolLM2", "Qwen3", "ILP", "Node"],
    repo: "https://github.com/tannnmayy/AI-Swarm",
    stages: [
      { id: "probe", label: "probe", detail: "Measure WebGPU, memory, bandwidth, and NAT type per device." },
      { id: "plan", label: "plan", detail: "ILP solver assigns contiguous layer slices by cost, not memory pledge." },
      { id: "infer", label: "infer", detail: "Hidden state walks the chain peer-to-peer; 2.3 KB per token over Wi-Fi." },
      { id: "heal", label: "heal", detail: "Worker drops then re-plan, recruit standby, replay. 13 s measured." },
      { id: "cache", label: "cache", detail: "Weight caching via Cache API — second join downloads nothing." },
    ],
    constraints: [
      "WebGPU + WebRTC require a secure context — plain http:// looks identical to 'no WebGPU'.",
      "bf16 to f16 conversion required; 0 of 134.5 M values overflowed.",
      "Layer splitting, not tensor parallelism — two collectives per layer is hopeless on Wi-Fi.",
    ],
    failures: [
      "Join-order ring placement was the status quo — naive and slow on heterogeneous devices.",
      "Pledged-memory scheduling ignores compute speed and network distance; one slow phone stalls everyone.",
    ],
    measured: [
      "60 tokens at 4.99 tok/s, median lap 63.6 ms on two real browsers.",
      "Recovery: 58 tokens dropped mid-answer; re-planned and finished in 13.1 s.",
      "295 passing tests across wire format, placement, fault recovery, and weight delivery.",
    ],
    redo: "Multi-objective ILP — latency vs throughput vs energy — and extend the model ladder to Qwen3 8B once a second GPU is available.",
  },
  {
    slug: "samsungprism",
    name: "Samsung PRISM — IoT Reliability Sim",
    kind: "simulation / reliability engineering",
    year: "2026",
    featured: true,
    outcome: "Tri-layer IoT simulator with Markov reliability chains — 239+ tests, validated against CASAS.",
    summary:
      "Samsung Research Institute (SRI-B) PRISM research internship. A Python simulation framework for IoT device interaction across a tri-layer Edge–Fog–Cloud architecture. Models graph topology, Markov reliability chains, and M/M/1 queueing for device availability and failure recovery. Validated against the CASAS smart-home dataset. Includes an HTML analytics dashboard and 239+ automated tests.",
    stack: ["Python", "Markov Chains", "Queueing Theory", "CASAS", "NetworkX", "pytest", "HTML"],
    stages: [
      { id: "topo", label: "topology", detail: "Graph model of Edge–Fog–Cloud device network with configurable link weights." },
      { id: "markov", label: "reliability", detail: "Markov chains compute MTTF, MTTR, and steady-state availability per node." },
      { id: "queue", label: "queueing", detail: "M/M/1 model for request latency and service saturation at each layer." },
      { id: "casas", label: "validate", detail: "Replay CASAS smart-home traces; compare predicted vs observed failure rates." },
      { id: "dash", label: "dashboard", detail: "HTML analytics: failure timelines, recovery curves, per-device uptime heatmap." },
    ],
    constraints: [
      "CASAS traces are residential — Edge nodes have different failure modes than enterprise hardware.",
      "Markov model assumes memoryless failures; correlated burst failures require a different model.",
    ],
    failures: [
      "First queueing model assumed Poisson arrivals; bursty IoT traffic violated M/M/1 assumptions.",
      "Graph topology needed empirical link weights — estimating them from the dataset introduced systematic bias.",
    ],
    measured: [
      "239+ automated tests covering topology, Markov transitions, and queueing edge cases.",
      "HTML dashboard with failure/recovery timelines validated against CASAS smart-home dataset.",
      "Selected via competitive DSA screening; mentors: Harit Sharma (Architect) and Swati Nain (Engineer), SRI-B.",
    ],
    redo: "Replace M/M/1 with G/G/1 approximation for bursty IoT arrivals and publish the CASAS validation slice publicly.",
  },
];

// Leave href out when a project has no public repo or live site.
export type ArchiveItem = { year: string; name: string; kind: string; stack: string; href?: string };

export const archive: ArchiveItem[] = [
  {
    year: "2026",
    name: "NeuroRead CAD",
    kind: "assistive",
    stack: "Python",
  },
  {
    year: "2026",
    name: "TravelAgent",
    kind: "agent",
    stack: "JavaScript",
  },
  {
    year: "2026",
    name: "Indian art form studio",
    kind: "graphics",
    stack: "TypeScript",
    href: "https://indian-art-form-jugalbandi.vercel.app",
  },
  {
    year: "2026",
    name: "AstroHack",
    kind: "hackathon",
    stack: "TypeScript",
    href: "https://astro-hack-six.vercel.app",
  },
  {
    year: "2026",
    name: "OS scheduler demo",
    kind: "systems",
    stack: "FCFS / SJF",
    href: "https://osproject-six.vercel.app",
  },
  {
    year: "2026",
    name: "ai-assistant",
    kind: "product",
    stack: "TypeScript",
    href: "https://github.com/panshularora/ai-assistant",
  },
  {
    year: "2025",
    name: "FoodClassifier",
    kind: "vision",
    stack: "PyTorch",
    href: "https://github.com/panshularora/FoodClassifier",
  },
];

export type TimelineItem = {
  id: string;
  when: string;
  title: string;
  org: string;
  orgHref?: string;
  place: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
};

export const timeline: TimelineItem[] = [
  {
    id: "mphasis",
    when: "May 2026 — Jul 2026",
    title: "Software Engineering Intern",
    org: "Mphasis · BlackRock engagement",
    orgHref: "https://www.mphasis.com/",
    place: "Noida, on-site",
    bullets: [
      "Technical consulting & enterprise client engagement with BlackRock at Mphasis Noida.",
      "Architected and integrated LLM-powered workflows with Anchorbrowser; built autonomous agentic systems for enterprise workflows.",
    ],
    tags: ["Tech Consulting", "Agents", "Enterprise LLM", "BlackRock"],
  },
  {
    id: "samsung",
    when: "Apr 2026 — Present",
    title: "PRISM Research Intern",
    org: "Samsung Research Institute (SRI-B)",
    orgHref: "https://research.samsung.com/",
    place: "Remote · Bengaluru mentors",
    current: true,
    bullets: [
      "Python simulation framework for IoT across a tri-layer Edge–Fog–Cloud architecture.",
      "Compared graph topology, Markov reliability chains, and queueing models for device interaction and availability.",
      "Validated against the CASAS smart-home dataset; 239+ automated tests and an HTML analytics dashboard for failure/recovery.",
      "Selected via competitive DSA screening. Mentors: Harit Sharma (Architect), Swati Nain (Engineer).",
    ],
    tags: ["IoT", "Reliability", "Simulation", "CASAS"],
  },
  {
    id: "fast",
    when: "2025 — Present",
    title: "Tech Lead",
    org: "FAST Club · NVIDIA-sponsored, SRM IST",
    place: "Chennai",
    current: true,
    bullets: [
      "Lead AI/ML initiatives under the NVIDIA-sponsored FAST club.",
      "Workshops, mentoring, and RAG-agent curriculum using NVIDIA’s LLM + vector DB material.",
    ],
    tags: ["Leadership", "NVIDIA", "RAG"],
  },
  {
    id: "srm",
    when: "2024 — 2028",
    title: "B.Tech Cybersecurity",
    org: "SRM Institute of Science and Technology",
    orgHref: "https://www.srmist.edu.in/",
    place: "Kattankulathur · CGPA 9.05",
    bullets: [
      "Coursework across networks, systems, and applied ML.",
      "Building production-shaped LLM and RAG projects on the side of the degree.",
    ],
    tags: ["Cybersecurity", "CGPA 9.05"],
  },
];

export const proof = [
  {
    state: "merged",
    title: "Fix transformers env when requests is not installed",
    repo: "huggingface/transformers",
    href: "https://github.com/huggingface/transformers/pull/48412",
    note: "The CLI crashed instead of reporting a missing optional dependency. Merged.",
  },
  {
    state: "merged",
    title: "Check the chain head against anchor.json in verify",
    repo: "AOSSIE-Org/OpenVerifiableLLM",
    href: "https://github.com/AOSSIE-Org/OpenVerifiableLLM/pull/210",
    note: "Verify trusted the wrong head. Merged.",
  },
  {
    state: "merged",
    title: "CPU-only tests for chain links, schedule, coverage, weights",
    repo: "AOSSIE-Org/OpenVerifiableLLM",
    href: "https://github.com/AOSSIE-Org/OpenVerifiableLLM/pull/208",
    note: "Coverage for the simple verifier path without a GPU. Merged.",
  },
  {
    state: "merged",
    title: "Fix vacuous built-ins SDK tests",
    repo: "Agenta-AI/agenta",
    href: "https://github.com/Agenta-AI/agenta/pull/5921",
    note: "Tests that passed without checking what they claimed.",
  },
  {
    state: "open",
    title: "Map leet 1 → i so 1gnore matches ignore",
    repo: "c2siorg/acf-sdk",
    href: "https://github.com/c2siorg/acf-sdk/pull/83",
    note: "Jailbreak pattern slipped through a leet hole in normalisation.",
  },
  {
    state: "open",
    title: "Run sidecar Go tests on Windows",
    repo: "c2siorg/acf-sdk",
    href: "https://github.com/c2siorg/acf-sdk/pull/85",
    note: "CI gap: Linux-only tests missed a Windows path.",
  },
  {
    state: "open",
    title: "Exit cleanly when default signatures are missing",
    repo: "mandiant/capa",
    href: "https://github.com/mandiant/capa/pull/3199",
    note: "capa should stop cleanly instead of dying when the default rules are absent.",
  },
  {
    state: "merged",
    title: "Clean up prefetch workers on early consumer exit",
    repo: "AOSSIE-Org/OpenVerifiableLLM",
    href: "https://github.com/AOSSIE-Org/OpenVerifiableLLM/pull/308",
    note: "Workers kept running after the consumer left.",
  },
  {
    state: "closed",
    title: "RAGAs metric and dataset fixes",
    repo: "vibrantlabsai/ragas",
    href: "https://github.com/vibrantlabsai/ragas/pulls?q=author%3Apanshularora",
    note: "BLEU first-sentence bug, ZeroDivision on empty answers, ContextPrecision = 1.0, async callbacks.",
  },
];

export const skills = [
  {
    group: "GenAI & LLMs",
    items: [
      "RAG Systems",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "Multi-Agent Workflows",
      "Vector DBs",
      "LLaMA",
      "Groq",
      "Prompt Optimization",
      "LLM Evals",
    ],
  },
  {
    group: "ML / DL",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Computer Vision",
      "OpenCV",
      "YOLO",
      "NumPy",
      "Pandas",
    ],
  },
  {
    group: "Python & Backend",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "AsyncIO",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "ChromaDB",
      "Pinecone",
    ],
  },
  {
    group: "Tech Consulting",
    items: [
      "Technical Consulting",
      "Enterprise Solution Architecture",
      "AI Strategy",
      "System Design",
    ],
  },
  {
    group: "Ops",
    items: ["Docker", "Linux", "CI/CD"],
  },
  { group: "Languages", items: ["Python", "TypeScript", "SQL", "Java", "Go"] },
];

export const awards = [
  "Winner — HackSummit 7.0 (1st / 500+ teams) — AI Swarm",
  "Winner — WiCyS Hackathon (1st / 200+ teams) — NeuroRead",
  "Top 5 — Schneider Electric Hackathon (Top 5 / 700+ teams)",
  "3rd place — HybridHack",
  "Finalist — Acentra Build to Care 2026",
  "AWS Certified Cloud Practitioner (2025)",
  "Oracle Certified AI Foundations Associate (2025)",
  "Machine Learning Specialization — DeepLearning.AI / Stanford (Andrew Ng)",
  "Deep Learning Specialization — DeepLearning.AI",
  "AWS Academy — Cloud, ML, NLP, Generative AI",
  "NVIDIA — RAG Agents with LLMs & Vector DBs",
];

export const nav = [
  { href: "/#work", id: "work", label: "Projects" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#opensource", id: "opensource", label: "Open source" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export const faq = [
  {
    q: "What do you actually want to work on?",
    a: "Production AI & GenAI systems: robust LLM pipelines, RAG with verified citations, ML/DL modeling, and scalable Python backend architecture. Also interested in technical consulting and enterprise AI solutions.",
  },
  {
    q: "Is NeuroRead a demo or a product?",
    a: "Hackathon-winning assistive reader with a real BKT/IRT loop. I would next ship a labeled simplify-eval set and put the judge JSON on screen by default.",
  },
  {
    q: "How does AI Swarm handle a device dropping out?",
    a: "The room re-plans, recruits a standby device that was held in reserve, and replays the dropped tokens. Measured recovery: 13.1 s from drop to finished sentence.",
  },
  {
    q: "Can I see code?",
    a: "GitHub is public. Featured systems link to repos and live demos from each bay plate.",
  },
  {
    q: "How fast do you reply?",
    a: "Usually within a few days. Use the note form or email. Internships and research first.",
  },
];

export const pods = [
  { slug: "neuroread", title: "Language mill", code: "NR-01", axis: "ingest" },
  { slug: "aiswarm", title: "Swarm layer", code: "AS-02", axis: "distribute" },
  { slug: "samsungprism", title: "Reliability sim", code: "SP-03", axis: "measure" },
];

export function getSystem(slug: string) {
  return systems.find((s) => s.slug === slug);
}

export const featured = systems.filter((s) => s.featured);

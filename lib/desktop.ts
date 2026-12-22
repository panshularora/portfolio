export type AppId =
  | "finder"
  | "notes"
  | "github"
  | "linkedin"
  | "terminal"
  | "messages"
  | "photos"
  | "resume"
  | "project";

export const notes = [
  { id: "about", title: "About Me" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "oss", title: "Open Source" },
  { id: "hackathons", title: "Hackathons & Wins" },
  { id: "stack", title: "Tech Stack" },
  { id: "resume", title: "Resume" },
  { id: "contact", title: "Hit Me Up" },
] as const;

export type NoteId = (typeof notes)[number]["id"];

export const photos = [
  { src: "/pics/passportsize.png", name: "Passport photo" },
  { src: "/pics/IMG_7180.JPG", name: "IMG_7180" },
];

export const apps: {
  id: AppId;
  title: string;
  pinned?: boolean;
  desktop?: boolean;
  blurb: string;
}[] = [
  { id: "finder", title: "Finder", pinned: true, desktop: true, blurb: "Files on this PC" },
  { id: "notes", title: "Notes", pinned: true, desktop: true, blurb: "About, work, stack, contact" },
  { id: "github", title: "GitHub", pinned: true, desktop: true, blurb: "Repos and pull requests" },
  { id: "linkedin", title: "LinkedIn", pinned: true, desktop: true, blurb: "Profile and certificates" },
  { id: "terminal", title: "Terminal", pinned: true, desktop: true, blurb: "whoami, open, contact" },
  { id: "messages", title: "Messages", pinned: true, desktop: true, blurb: "Write to Panshul" },
  { id: "photos", title: "Photos", pinned: true, desktop: true, blurb: "Pictures from the pics folder" },
  { id: "resume", title: "Resume", pinned: true, desktop: true, blurb: "The one-page PDF" },
];

export const hackathons = [
  {
    name: "HackSummit 7.0",
    result: "1st of 500+ teams",
    year: "2026",
    project: "AI Swarm",
    detail:
      "Team SE7EN. A transformer split layer-by-layer across browsers over WebRTC. A dropped worker is re-planned and the tokens replay. Measured recovery 13.1 seconds.",
  },
  {
    name: "WiCyS Hackathon, SRMIST",
    result: "1st of 200+ teams",
    year: "2025",
    project: "NeuroRead",
    detail:
      "Adaptive reading for dyslexic and neurodivergent learners. Built with Tanmay Singh and Naman Rai. Posted on LinkedIn after the win.",
  },
  {
    name: "Schneider Electric Hackathon",
    result: "Top 5 of 700+ teams",
    year: "2025",
    project: "Finalist build",
    detail: "Reached the top five in a field of more than 700 teams.",
  },
  {
    name: "HybridHack",
    result: "3rd place",
    year: "2025",
    project: "HybridHack",
    detail: "Third on the board.",
  },
  {
    name: "Acentra Build to Care",
    result: "Finalist",
    year: "2026",
    project: "ClaimShield Nexus",
    detail:
      "Finalist at Acentra Health's Build to Care 2026, hosted by Hackforge at SRM. A post-adjudication SIU desk for Medicaid-style fraud, waste, and abuse.",
    href: "https://github.com/panshularora/ACENTRA_ClaimShield_Nexus",
  },
];

export const certificates = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", when: "Issued Jul 2026 · expires Jul 2029" },
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", when: "Issued Oct 2025" },
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI / Stanford · Andrew Ng", when: "2025" },
  { name: "Supervised Machine Learning: Regression and Classification", issuer: "Stanford / DeepLearning.AI", when: "Aug 2025" },
  { name: "Advanced Learning Algorithms", issuer: "Stanford / DeepLearning.AI", when: "Sep 2025" },
  { name: "Unsupervised Learning, Recommenders, Reinforcement Learning", issuer: "Stanford / DeepLearning.AI", when: "Sep 2025" },
  { name: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI", when: "Dec 2025" },
  { name: "Improving Deep Neural Networks", issuer: "DeepLearning.AI", when: "Dec 2025" },
  { name: "Machine Learning I", issuer: "Columbia+", when: "Aug 2025" },
  { name: "AWS Academy Graduate — Cloud Foundations", issuer: "AWS Academy · SRM IST workshop", when: "20 Jan 2026 · 20 hours" },
  { name: "AWS Academy — ML, NLP, Generative AI", issuer: "AWS Academy", when: "2025–2026" },
  { name: "RAG Agents with LLMs and Vector DBs", issuer: "NVIDIA", when: "FAST club curriculum" },
  { name: "Programming in Java", issuer: "IIT Kharagpur", when: "NPTEL" },
  { name: "Google Analytics Certification", issuer: "Skillshop", when: "Aug 2025" },
];

export type ExtraProject = { name: string; kind: string; year: string; summary: string; href?: string; stack: string[] };

export const extraProjects: ExtraProject[] = [
  {
    name: "RAVEN",
    kind: "simulation",
    year: "2026",
    summary: "Industrial leak isolation for SRM 21MEO106T. Story-mode control room in the browser, Python 3.13 core, optional CoppeliaSim.",
    stack: ["Python", "JavaScript"],
  },
  {
    name: "ClaimShield Nexus",
    kind: "hackathon",
    year: "2026",
    summary: "Finalist, Acentra Build to Care. SIU worklist for Medicaid-style fraud, waste, and abuse, with a hash-chained audit and a graph of cases.",
    href: "https://github.com/panshularora/ACENTRA_ClaimShield_Nexus",
    stack: ["Python", "FastAPI"],
  },
  {
    name: "ZED tracker studio",
    kind: "vision",
    year: "2026",
    summary: "Multi-object tracking workbench: ByteTrack-style runs, scenario replay, stress maps, and honest result cards on MOT-style clips.",
    href: "https://github.com/panshularora/zed-ps2-tracker",
    stack: ["Python"],
  },
];

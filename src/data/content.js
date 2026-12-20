// ─────────────────────────────────────────────────────────────
// ALL SITE TEXT LIVES HERE. Edit this file to change wording,
// links, projects or experience — no component changes needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Riyanka Steffy Sylvester",
  firstName: "Riyanka",
  headline: "Forward Deployed Engineer | Applied AI & LLM Solutions | Financial Services",
  pitch: "I build evaluated RAG and multi-agent systems for banking.",
  summary:
    "Applied AI engineer moving into forward deployed engineering. Brings 2.5 years of Python engineering and customer-facing work in regulated banking and credit card operations at HSBC and Synchrony Financial, plus a Master's in Business Analytics with an Artificial Intelligence specialization from the University of North Texas. Builds production-style AI systems in Python: hybrid RAG with evaluation harnesses, LangGraph multi-agent workflows with human-in-the-loop and audit logging, and containerized FastAPI services.",
  currently: "Building and evaluating RAG and multi-agent systems for banking use cases.",

  // TODO: replace the placeholder links below.
  links: {
    email: "riyankasteffy22@gmail.com",
    linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN",
    github: "https://github.com/YOUR-GITHUB",
    resume: "./resume.pdf", // drop resume.pdf into /public
  },

  // AVATAR: leave null to use the built-in animated illustration.
  // To use your own image/GIF, put it in /public (e.g. /public/avatar.png)
  // and set: avatarSrc: "./avatar.png"
  avatarSrc: null,
};

export const about = {
  points: [
    {
      title: "Banking domain, from the inside",
      text: "2.5 years in regulated retail banking and credit card operations — I know what audit trails, compliance checks and real customer issues look like.",
    },
    {
      title: "Builds, then measures",
      text: "Every system ships with a golden evaluation set: retrieval recall, citation accuracy, faithfulness, latency and cost — so quality is a number, not a feeling.",
    },
    {
      title: "Customer-facing by default",
      text: "Comfortable scoping ambiguous problems with stakeholders and explaining results to technical and non-technical audiences.",
    },
  ],
};

export const skills = [
  { group: "Languages & Data", items: ["Python", "SQL", "Pandas", "NumPy", "PostgreSQL"] },
  { group: "Applied AI & LLMs", items: ["Hybrid RAG (dense + BM25)", "Reranking & RRF", "LangGraph", "Multi-agent systems", "Tool calling", "Agent memory", "Human-in-the-loop", "Structured outputs (Pydantic)"] },
  { group: "Frameworks & Infra", items: ["LangChain", "LlamaIndex", "FastAPI", "Docker", "REST APIs", "Git", "Linux", "Chroma", "pgvector"] },
  { group: "Evaluation & Observability", items: ["Golden datasets", "LLM-as-judge", "Faithfulness", "Citation accuracy", "Latency & cost tracking", "Structured logging"] },
  { group: "Analytics & Domain", items: ["Power BI", "Tableau", "Retail banking", "Credit card servicing", "Regulated environments"] },
];

// status: "In progress" | "Live" — update as each project ships.
export const projects = [
  {
    name: "Advanced Hybrid RAG System for Banking Policies & Product Knowledge",
    short: "Hybrid RAG",
    status: "In progress",
    description:
      "End-to-end RAG over synthetic banking policy and product documents. Dense embeddings + BM25 fused with reciprocal rank fusion, reranking and metadata filtering, explicit source citations, and a confidence-based refusal for out-of-scope questions.",
    highlights: ["Golden evaluation set", "Recall · citation accuracy · faithfulness", "FastAPI endpoint + demo UI"],
    stack: ["Python", "LangChain/LlamaIndex", "BM25", "Reranking", "FastAPI", "Chroma/pgvector"],
    repo: "https://github.com/YOUR-GITHUB/banking-hybrid-rag",
    demo: null, // add live URL when deployed
  },
  {
    name: "Multi-Agent Customer Service Resolution Orchestrator",
    short: "Multi-Agent",
    status: "In progress",
    description:
      "Stateful LangGraph system for simulated credit-card and banking inquiries, with agents for intent routing, knowledge retrieval, tool-based resolution, compliance checking and escalation.",
    highlights: ["Mock tools: account, transactions, cases", "Short- & long-term memory", "Human-in-the-loop + audit log"],
    stack: ["LangGraph", "Tool calling", "Pydantic", "Memory", "Python"],
    repo: "https://github.com/YOUR-GITHUB/banking-multi-agent-orchestrator",
    demo: null,
  },
  {
    name: "Productionized RAG Service with Evaluation Harness & Observability",
    short: "RAG in Production",
    status: "In progress",
    description:
      "The banking RAG system as a containerized FastAPI service — request validation, error handling, config management, health checks — plus a reusable evaluation harness and structured observability.",
    highlights: ["Precision/recall, LLM-as-judge, latency, cost", "JSON + human-readable eval reports", "Audit logging & PII notes"],
    stack: ["FastAPI", "Docker", "Eval harness", "Observability", "Python"],
    repo: "https://github.com/YOUR-GITHUB/rag-service-eval-harness",
    demo: null,
  },
];

export const experience = [
  {
    role: "Python Backend Engineer",
    company: "HSBC",
    location: "India",
    dates: "Jan 2022 – Jun 2024",
    bullets: [
      "Built Python (Pandas) backend scripts to extract, clean and transform retail banking service and case data into structured datasets.",
      "Integrated with cloud-based banking and CRM platforms to pull account, case and interaction data, keeping records accurate and auditable.",
      "Automated recurring service-metric reporting with data validation rules, and built Power BI dashboards and data models for team leads.",
      "Ran root-cause analyses on recurring customer issues and turned them into process and tooling fixes with operations teams.",
    ],
  },
  {
    role: "Financial Services Analyst",
    company: "Synchrony Financial",
    location: "India",
    dates: "Dec 2021 – Sep 2022",
    bullets: [
      "Owned credit card service inquiries end to end, capturing structured issue data for analysis.",
      "Analyzed First Call Resolution (FCR) and efficiency metrics to pinpoint bottlenecks in card-servicing workflows.",
      "Documented recurring issues and resolution steps as reusable runbooks.",
    ],
  },
];

export const education = [
  { degree: "Master's in Business Analytics, Specialization in Artificial Intelligence", school: "University of North Texas", dates: "2024 – 2026" },
  { degree: "Bachelor of Arts (Psychology, English Literature, Journalism)", school: "Osmania University, India", dates: "2018 – 2021" },
];

export const certifications = [
  { name: "AI Forward Deployed Engineer Program (Full Stack AI Engineering)", issuer: "Coding Masters", status: "In progress" },
  { name: "Google AI Certification", issuer: "Google", status: "Completed" },
  { name: "Power BI Certification", issuer: "Microsoft Power BI", status: "Completed" },
  { name: "Certified Business Analysis Professional (CBAP)", issuer: "IIBA", status: "In progress" },
];

export const footer = "Building AI that banks can trust — grounded, evaluated, auditable.";

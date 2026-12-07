// Site copy. Facts only from BUILD_PLAN.md §7. Gaps are marked TODO(owner).
export const HERO = {
  role: "AI/ML & Full-Stack Engineering.",
  given: ["Y", "E", "ADHU"] as const, // the E drops out
  family: "KRISHNA.",
  beat2: { lead: "Building intelligent systems", tail: "from neural architectures to scalable interfaces." },
  beat3: {
    meta: "B.Tech CSE · VIT-AP · Calicut, Kerala",
    lead: "Studying how machines learn",
    tail: "and how matter arranges itself.",
  },
  closing: "Find the structure. Then build on it.",
};

export const ABOUT = {
  facts: [
    ["Study", "B.Tech CSE, VIT-AP University, 2023–2027"],
    ["From", "Calicut, Kerala"],
    ["Into", "Computational materials science, applied mathematics, data structures"],
    ["Looking for", "AI engineer, ML engineer, data scientist, SDE roles"],
  ] as const,
};

export const LINKS = {
  github: "https://github.com/yaadhuu",
  leetcode: "https://leetcode.com/u/yaadhuu/",
};

// TODO(owner): public contact email, e.g. "name@example.com". Contact page hides the email row while null.
export const EMAIL: string | null = null;

// TODO(owner): 3–5 first-person lines for the Me page.
export const ME_NOTE: string[] = [];

export const RESUME = {
  name: "Yeadhu Krishna P",
  experience: [
    { role: "ML Intern", org: "CompileIT", when: "Mar – Jun 2025" },
    { role: "Data Science Intern", org: "Zidio Development", when: "" }, // TODO(owner): dates
    { role: "Open Source Contributor", org: "GSSoC", when: "May – Oct 2025" },
    { role: "Technical Team Member", org: "Null Chapter Club, VIT-AP", when: "Sep 2024 – present" },
  ],
  education: [
    { school: "VIT-AP University, Amaravati", what: "B.Tech Computer Science & Engineering · CGPA 8.45", when: "2023 – 2027" },
    { school: "Kendriya Vidyalaya, Calicut", what: "Class XII · 89%", when: "2020 – 2022" },
  ],
  honors: [
    "1st place, MLH Hacktoberfest Hack Day Amaravati, with Bliss (team ACDC)",
    // TODO(owner): "fixit" hackathon first prize (Nov 2026) details, certificates
  ],
  // Grouped from the tools used across the projects on this site.
  skills: [
    ["Machine learning", "PyTorch, LightGBM, Random Forests, federated learning, embeddings, RAG"],
    ["Retrieval", "pgvector, ChromaDB, BM25, reciprocal rank fusion"],
    ["Web", "TypeScript, Next.js, React, three.js, FastAPI, Flask, Streamlit"],
    ["Data & infra", "Postgres, Supabase, Prisma, SQLite, Docker, GitHub Actions, Prometheus, MQTT"],
    ["Foundations", "Data structures, applied mathematics, computational materials science"],
  ] as const,
};

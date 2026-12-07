// Facts only from BUILD_PLAN.md §7. Repo links only where the plan gives one.
export type ArtKind = "galaxy" | "flood" | "rag" | "federated" | "ladder" | "spectrum" | "posters" | "candles";

export type Project = {
  slug: string;
  title: string;
  line: string;
  summary: string;
  facts: string[];
  stack: string[];
  links: { label: string; href: string }[];
  honor?: string;
  note?: string;
  art: ArtKind;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "bliss",
    title: "Bliss",
    line: "See what your images mean.",
    summary:
      "A 3D galaxy of your photos, arranged by meaning. Search in plain language and Bliss shows why each photo matched.",
    facts: [
      "768-d pgvector embeddings with Gemma 4 and SigLIP",
      "92.8% tagging accuracy on 69 hand-checked images",
      "Galaxies shared by QR code, no account needed",
      "Per-user Row Level Security",
    ],
    stack: ["Next.js", "TypeScript", "three.js", "react-three-fiber", "Supabase", "Cloudinary", "Render"],
    links: [
      { label: "Live", href: "https://bliss-cmmx.onrender.com/" },
      { label: "Code", href: "https://github.com/yaadhuu/bliss" },
    ],
    honor: "1st place, MLH Hacktoberfest Hack Day Amaravati (team ACDC)",
    note: "Free-tier hosting: the first load can take up to a minute.",
    art: "galaxy",
    featured: true,
  },
  {
    slug: "trueflood",
    title: "TrueFlood",
    line: "A flood alarm that explains itself.",
    summary:
      "ESP32 sensors (simulated in Wokwi) report over MQTT to a Flask bridge. Safety rules fire every alarm with a readable reason. The model only advises.",
    facts: [
      "Three layers: safety rules, an advisory Random Forest, and Open-Meteo weather fusion that only adds reasons",
      "On the demo data the Random Forest loses to persistence (0.46 vs 0.71 macro-F1), so the build fails and ML never touches the siren",
      "Real-data track (USGS 05389500, 2 days ahead): F1 0.9016, recall 0.9912, vs 0.8519 for persistence",
      "38 pytest tests, GitHub Actions CI, Prometheus, PSI drift monitor",
    ],
    stack: ["ESP32", "MQTT", "Flask", "Random Forest", "SQLite", "Twilio", "Prometheus", "GitHub Actions"],
    links: [],
    art: "flood",
    featured: true,
  },
  {
    slug: "studymind",
    title: "StudyMind AI",
    line: "Ask your PDFs. Get page numbers back.",
    summary:
      "A retrieval-augmented PDF assistant. Every answer cites the page it came from, so you can check it.",
    facts: [
      "Hybrid vector + BM25 search fused with reciprocal rank fusion",
      "Page citations [p.N] on every answer",
      "Four modes: chat, quiz, summary, ELI5",
      "Evaluated with recall@k and MRR; 12 offline tests in CI",
    ],
    stack: ["FastAPI", "PyMuPDF", "ChromaDB", "MiniLM", "Groq Llama 3.3 70B", "Docker"],
    links: [],
    note: "No live demo: it needs about 2 GB of memory. Repo: pdf-summarizer-Ai.",
    art: "rag",
    featured: true,
  },
  {
    slug: "fedsentry",
    title: "FedSentry",
    line: "Intrusion detection that learns without pooling the data.",
    summary:
      "Capstone project: federated network intrusion detection on Edge-IIoTset, with a gate for attacks it has never seen.",
    facts: [
      "LightGBM triage, a federated 3-stream network, and an open-set zero-day gate",
      "FedAvg, FedProx and FedAvgM, with differential-privacy noise",
      "Robust aggregation against label-flip poisoning",
      "v9 quick run: cascade macro-F1 0.764, benign false-positive rate 0.98%",
    ],
    stack: ["Python", "LightGBM", "Federated learning", "FastAPI"],
    links: [],
    note: "The v10 full run is still in progress.",
    art: "federated",
  },
  {
    slug: "compparity",
    title: "CompParity",
    line: "Pay, compared level for level.",
    summary: "Compensation APIs normalised onto one shared 8-level ladder, so offers from different companies line up.",
    facts: ["8-level shared ladder", "P25 / P50 / P75 per level", "Deduplicated submissions"],
    stack: ["Next.js 16", "TypeScript", "Prisma", "Neon Postgres", "Vercel"],
    links: [{ label: "Live", href: "https://comp-parity-main.vercel.app" }],
    art: "ladder",
  },
  {
    slug: "lyra",
    title: "Lyra",
    line: "Audio in, piano MIDI out.",
    summary: "Transcribes piano audio to MIDI from CQT spectrograms across all 88 keys.",
    facts: [
      "CQT spectrograms, 88 piano keys",
      "CNN, CNN-BiLSTM-Attention and hybrid onset-frame models",
      "About 0.526 validation F1 in the training logs",
    ],
    stack: ["PyTorch", "WandB"],
    links: [],
    art: "spectrum",
  },
  {
    slug: "ozilly",
    title: "Ozilly",
    line: "More movies like the one you loved.",
    summary: "A content-based movie recommender with live posters.",
    facts: ["NLP features", "Precomputed cosine-similarity matrix", "18 recommendations with live TMDB posters"],
    stack: ["Python", "Streamlit"],
    links: [{ label: "Live", href: "https://weds2isikahulmykbeldox.streamlit.app/" }],
    art: "posters",
  },
  {
    slug: "primetrade",
    title: "PrimeTrade.ai",
    line: "Futures orders from the terminal.",
    summary: "A command-line client for the Binance Futures Testnet.",
    facts: ["MARKET, LIMIT and STOP-LIMIT orders", "Pydantic validation", "Layered services, tested with pytest"],
    stack: ["Python", "Pydantic", "pytest"],
    links: [],
    art: "candles",
  },
];

export const featured = PROJECTS.filter((p) => p.featured);
export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

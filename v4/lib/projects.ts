// Project data drives both the home exhibition and /work/[slug].
// Add a project by adding an entry here and its media under public/media/projects/<slug>/.
// Facts only from the resume and codex/PORTFOLIO_PLAN.md §9. Unknowns stay undefined, never invented.

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  kind: string; // the placard's "medium"
  year?: string; // TODO(owner)
  role: string;
  team?: string;
  stack: string[];
  links: { code?: string; live?: string };
  cover?: string; // /media/projects/<slug>/cover.jpg once supplied
  metric: Metric; // the one number on the placard
  problem: string;
  built: string[];
  letGo?: string[];
  results: Metric[];
  honest?: string; // the unflattering number, said plainly
};

export const projects: Project[] = [
  {
    slug: "bliss",
    title: "Bliss",
    tagline: "See what your images mean.",
    kind: "Semantic photo search, 3D",
    role: "Team of four, hackathon build",
    team: "Anand Raja, Hrishi Koushal, Midhun Raj J",
    stack: ["Next.js", "TypeScript", "react-three-fiber", "Supabase pgvector", "Gemma 4", "SigLIP"],
    links: { code: "https://github.com/yaadhuu/bliss", live: "https://bliss-cmmx.onrender.com/" },
    metric: { value: "1st", label: "MLH Hack Day Amaravati" },
    problem: "Photo libraries are searched by date and filename. People remember what was in the picture.",
    built: [
      "A 3D galaxy of photos grouped by meaning, from 768-dimension embeddings in pgvector.",
      "Plain-words search that shows why a photo matched, with the matching area highlighted.",
      "Naming people, and sharing a galaxy by QR code without an account, behind per-user row level security.",
    ],
    results: [
      { value: "92.8%", label: "match accuracy on 69 hand-checked images" },
      { value: "1st", label: "place, MLH Hack Day Amaravati" },
    ],
  },
  {
    slug: "trueflood",
    title: "TrueFlood",
    tagline: "Flood alerts two days ahead, with a reason.",
    kind: "IoT forecasting and alerting",
    role: "Built with Farukh Hussain",
    stack: ["Python", "scikit-learn", "Flask", "MQTT", "SQLite", "Docker"],
    links: { code: "https://github.com/yaadhuu/TrueFlood" },
    metric: { value: "0.90", label: "F1, two days ahead" },
    problem: "A flood warning people ignore is worse than none. Alerts have to be early and explainable.",
    built: [
      "Simulated ESP32 nodes send water level, rainfall and pressure over MQTT to a Flask API and SQLite.",
      "A Random Forest forecasts floods two days ahead from 19 years of USGS data for the Mississippi at McGregor, Iowa.",
      "Alarms stay on clear rule-based thresholds; the model only advises, so every alert has a stated reason.",
      "Data-drift monitoring, WhatsApp alerts with SMS fallback, 38 tests in CI.",
    ],
    results: [
      { value: "0.90", label: "F1 under time-series cross-validation" },
      { value: "99%", label: "recall" },
      { value: "0.85", label: "F1 of the persistence baseline it beats" },
    ],
    honest: "On the demo-data track the forest loses to persistence, 0.46 against 0.71 macro-F1.",
  },
  {
    slug: "studymind-ai",
    title: "StudyMind AI",
    tagline: "Ask your PDFs. Get the page.",
    kind: "Retrieval-augmented study assistant",
    role: "Solo",
    stack: ["Python", "FastAPI", "ChromaDB", "Hugging Face", "Llama 3.3 70B", "Groq"],
    links: { code: "https://github.com/yaadhuu/pdf-summarizer-Ai" },
    metric: { value: "RRF", label: "hybrid vector + BM25 search" },
    problem: "LLM answers about your notes sound right and cite nothing. A student needs the page to check it.",
    built: [
      "Pages split into 500-character chunks, embedded with MiniLM, stored in ChromaDB.",
      "Hybrid retrieval, semantic plus BM25, merged by reciprocal rank fusion; top three chunks go to Llama 3.3 with a grounded prompt.",
      "Four modes as FastAPI endpoints: Q&A, quiz, summary, simple explanation.",
    ],
    results: [
      { value: "33", label: "question evaluation set, recall@3 and MRR" },
      { value: "12", label: "automated tests in CI" },
    ],
  },
  {
    slug: "lyra",
    title: "Lyra",
    tagline: "Piano audio, turned into notes.",
    kind: "Music transcription, deep learning",
    role: "Solo",
    stack: ["Python", "PyTorch", "Librosa", "CNN", "BiLSTM", "Attention"],
    links: { code: "https://github.com/yaadhuu/Lyra-Audio_to_MIDI-Converter" },
    metric: { value: "0.67", label: "precision on validation" },
    problem: "Transcribing piano by ear takes hours. Polyphony makes it hard for software too.",
    built: [
      "Audio becomes an 84-bin Constant-Q spectrogram; the model predicts which of 88 keys sound in each frame.",
      "A CNN-BiLSTM-attention network in PyTorch: CNN for note shapes, BiLSTM for context, attention for the key moments.",
      "Trained on OMAPS with weighted loss, since only about 2% of labels are active notes.",
    ],
    results: [
      { value: "0.53", label: "frame-level F1" },
      { value: "0.67", label: "precision" },
    ],
    honest: "0.53 F1 is a working first model, not a solved problem.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

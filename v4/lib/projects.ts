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
  status?: string; // set while a project is still being built
  pipeline: { step: string; detail: string }[]; // the interactive "how it works" walk-through
};

export const projects: Project[] = [
  {
    slug: "trueflood",
    title: "TrueFlood",
    tagline: "Forecasting flood risk two days ahead on the Mississippi.",
    kind: "IoT forecasting and alerting",
    role: "Built with Farukh Hussain",
    stack: ["Python", "scikit-learn", "Flask", "MQTT", "SQLite", "Docker"],
    links: { code: "https://github.com/yaadhuu/TrueFlood" },
    metric: { value: "0.90", label: "F1 in time-series validation" },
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
    pipeline: [
      { step: "Sense", detail: "ESP32 nodes (simulated) publish water level, rainfall and pressure over MQTT every few seconds." },
      { step: "Store", detail: "A Flask REST service validates readings and writes them to SQLite with timestamps per node." },
      { step: "Forecast", detail: "A Random Forest trained on 19 years of USGS data predicts flood risk two days ahead." },
      { step: "Decide", detail: "Alert levels come from clear rule-based thresholds. The forecast advises; it never fires an alarm alone." },
      { step: "Alert", detail: "Every alert states its reason and goes out on WhatsApp, with SMS as the fallback." },
      { step: "Watch", detail: "Data-drift checks flag when live readings stop looking like the training data. 38 tests run in CI." },
    ],
  },
  {
    slug: "supportlens",
    title: "SupportLens Copilot",
    tagline: "A support copilot that traces each recommendation to customer records and policy.",
    kind: "LLM support copilot, tool calling",
    role: "Solo",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "ChromaDB", "Groq", "LangGraph", "Docker"],
    links: {},
    metric: { value: "6", label: "stages in each ticket trace" },
    problem: "Support copilots draft confident replies with no trail behind them. An agent cannot check a refund decision it cannot trace.",
    built: [
      "A FastAPI and PostgreSQL backend that models customers, orders and tickets with SQLAlchemy.",
      "Policy documents chunked and indexed in ChromaDB, so every recommendation can quote the passage it relies on.",
      "LLM tool calling over Groq: the model looks up records and policies itself, then extracts a structured recommendation.",
      "A rules layer and an evidence trail for each ticket: records consulted, passages used, tools run, rules applied, what is missing.",
      "Consequential actions, such as refunds, wait for a human to approve. With thin evidence the copilot abstains or escalates.",
    ],
    results: [
      { value: "6", label: "stages recorded in every evidence trail" },
      { value: "100%", label: "of refunds routed through human approval" },
    ],
    honest: "The copilot recommends; it never acts alone. With thin evidence it abstains or escalates instead of guessing.",
    pipeline: [
      { step: "Ticket", detail: "A customer message arrives and is parsed into intent, entities and urgency." },
      { step: "Look up", detail: "The model calls tools to fetch the customer, their orders and payment history from PostgreSQL." },
      { step: "Retrieve", detail: "Relevant policy passages are pulled from ChromaDB with sentence-transformer embeddings." },
      { step: "Reason", detail: "Rules and the LLM combine the evidence into one recommendation, with missing evidence listed." },
      { step: "Approve", detail: "Refunds and other consequential actions wait for a human. Weak evidence means abstain or escalate." },
      { step: "Trace", detail: "Every step is stored as an evidence trail, so any decision can be audited later." },
    ],
  },
  {
    slug: "studymind-ai",
    title: "StudyMind AI",
    tagline: "A study assistant that cites the page behind each answer.",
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
    pipeline: [
      { step: "Chunk", detail: "PDF pages are split into 500-character chunks, keeping the page number with each one." },
      { step: "Embed", detail: "Chunks are embedded with a Hugging Face MiniLM model and stored in ChromaDB." },
      { step: "Retrieve", detail: "Vector search and BM25 keyword search run side by side and are merged by reciprocal rank fusion." },
      { step: "Ground", detail: "The top three chunks go to Llama 3.3 with a prompt that only allows answers from them." },
      { step: "Cite", detail: "Answers carry the page they came from, so a student can open the PDF and check." },
      { step: "Measure", detail: "Retrieval is scored with recall@3 and MRR on a 33-question evaluation set." },
    ],
  },
  {
    slug: "lyra",
    title: "Lyra",
    tagline: "Transcribing piano recordings into MIDI.",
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
    honest: "The model reached 0.53 frame-level F1 on validation. Overlapping notes remain difficult to transcribe.",
    pipeline: [
      { step: "Listen", detail: "A piano recording is loaded with Librosa and resampled." },
      { step: "Transform", detail: "Audio becomes an 84-bin Constant-Q spectrogram, a picture of pitch over time." },
      { step: "See", detail: "CNN layers learn the shapes notes make in the spectrogram." },
      { step: "Remember", detail: "A bidirectional LSTM reads the frames before and after, so held notes stay held." },
      { step: "Focus", detail: "Attention weights the moments that matter most for each prediction." },
      { step: "Transcribe", detail: "The model outputs which of the 88 keys sound in each frame, written out as MIDI." },
    ],
  },
  {
    slug: "bliss",
    title: "Bliss",
    tagline: "Finding photos by describing what you remember.",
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
    pipeline: [
      { step: "Ingest", detail: "Photos upload to Supabase storage; each is embedded once with SigLIP into a 768-dimension vector." },
      { step: "Index", detail: "Vectors live in Postgres with pgvector, behind row level security so every library stays private." },
      { step: "Map", detail: "Embeddings are projected to 3D and grouped, so similar photos sit together in the galaxy." },
      { step: "Search", detail: "A plain-words query is embedded the same way and matched by cosine similarity." },
      { step: "Explain", detail: "The match shows where the model looked, so a result can be checked rather than trusted." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

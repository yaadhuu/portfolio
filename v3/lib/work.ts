// Featured project deep dives. Facts only from codex/PORTFOLIO_PLAN.md section 9; gaps stay TODO(owner).
export type Stat = [value: string, label: string];
export type Project = {
  slug: string; title: string; ink: string; inkText: string; label: string;
  line: string; team: string; stack: string[];
  links: [label: string, href: string][];
  sections: [heading: string, paragraphs: string[]][];
  stats: Stat[]; statNote?: string; limits: string[]; todo?: string[];
};

export const projects: Project[] = [
  {
    slug: "bliss", title: "Bliss", ink: "#233abb", inkText: "#233abb", label: "Live demo screenshots",
    line: "See what your images mean: a 3D galaxy of photos grouped by meaning, searchable in plain words.",
    team: "Team ACDC, a team of four with Anand Raja, Hrishi Koushal and Midhun Raj J. Built in one day.",
    stack: ["Next.js", "TypeScript", "react-three-fiber", "Supabase", "pgvector", "Cloudinary", "Render", "Python", "SigLIP", "Gemma 4"],
    links: [["Live demo", "https://bliss-cmmx.onrender.com/"], ["Code", "https://github.com/yaadhuu/bliss"]],
    sections: [
      ["What it does", ["Your photos become a 3D galaxy, grouped by meaning.", "Search in plain words; Bliss shows why a photo matched and highlights the area that matched. You can name people, and share a galaxy by QR code without an account."]],
      ["How it works", ["Images are stored as 768-dimension embeddings in Supabase with pgvector. The Python pipeline uses SigLIP and Gemma 4. Row level security is per user.", "The app is Next.js and TypeScript with react-three-fiber, Supabase, Cloudinary and Render."]],
      ["Recognition", ["1st place with team ACDC at MLH Hacktoberfest Hack Day Amaravati, hosted at VIT-AP."]],
    ],
    stats: [["92.8%", "correct on 69 hand-checked images (Python pipeline, per the README)"], ["768", "dimensions per embedding (pgvector)"], ["1st", "place, Hack Day Amaravati"]],
    limits: ["The first load can take up to a minute while the Render server wakes up."],
  },
  {
    slug: "trueflood", title: "TrueFlood", ink: "#0e7c86", inkText: "#0b6870", label: "Illustration",
    line: "River-level alerts where rules decide and a model only advises.",
    team: "Built with Farukh Hussain.",
    stack: ["ESP32 (Wokwi)", "MQTT", "Flask", "SQLite", "Random Forest", "WhatsApp + SMS", "Docker"],
    links: [["Code", "https://github.com/yaadhuu/TrueFlood"]],
    sections: [
      ["What it does", ["A simulated ESP32 sends river levels over MQTT to a Flask service with SQLite. Rules decide every alert and give a reason. Alerts and a live dashboard sit on top.", "Alerts go out on WhatsApp, with SMS as the fallback. A data-drift check runs on the data."]],
      ["How it works", ["A Random Forest trained on 19 years of real USGS data (gauge 05389500, Mississippi at McGregor, Iowa) predicts 2 days ahead. It is evaluated with time-series cross-validation against a persistence baseline.", "The model advises; it never fires an alert on its own."]],
      ["Results", ["On the real-data track the forest reaches F1 0.90 and recall 99%, against 0.85 for persistence.", "On the demo-data track the forest loses to persistence: 0.46 against 0.71 macro-F1. Both results are reported."]],
    ],
    stats: [["0.90", "F1 on real USGS data, 2 days ahead"], ["99%", "recall on the same track"], ["0.85", "F1 of the persistence baseline"], ["38", "tests in CI"]],
    limits: ["The sensor is a simulated ESP32 in Wokwi.", "On demo data the forest is worse than persistence (0.46 against 0.71 macro-F1)."],
  },
  {
    slug: "fedsentry", title: "FedSentry", ink: "#3a3a3a", inkText: "#3a3a3a", label: "Illustration",
    line: "Federated intrusion detection on Edge-IIoTset, with robust aggregation against poisoning.",
    team: "Capstone project.",
    stack: ["Edge-IIoTset", "LightGBM", "Federated learning", "FedAvg", "FedProx", "FedAvgM", "Differential privacy", "FastAPI"],
    links: [],
    sections: [
      ["What it does", ["Federated intrusion detection on the Edge-IIoTset dataset, with a FastAPI dashboard."]],
      ["How it works", ["Three stages: LightGBM triage, a federated three-stream network, and an open-set gate for zero-day traffic.", "Training compares FedAvg, FedProx and FedAvgM, adds differential-privacy noise, and uses robust aggregation against label-flip poisoning."]],
    ],
    stats: [],
    statNote: "Figures appear here once the owner confirms the final run.",
    limits: ["No figures are shown until the final run is confirmed."],
    todo: ["Confirm the status of the v10 run", "Repository link"],
  },
  {
    slug: "studymind", title: "StudyMind AI", ink: "#e8c93a", inkText: "#6b5a00", label: "Scripted demo",
    line: "Ask questions about your PDFs and get answers that cite the page.",
    team: "TODO(owner): solo or team?",
    stack: ["FastAPI", "PyMuPDF", "ChromaDB", "MiniLM", "BM25", "Llama 3.3 70B", "Groq"],
    links: [["Code", "https://github.com/yaadhuu/pdf-summarizer-Ai"]],
    sections: [
      ["What it does", ["Upload PDFs and ask questions; every answer cites the page it came from.", "Four modes: Q&A, quiz, summary and simple explanation."]],
      ["How it works", ["PyMuPDF extracts text in 500-character chunks. MiniLM embeddings go into ChromaDB.", "Retrieval is hybrid: vector search and BM25, merged with reciprocal rank fusion. The top 3 chunks go to Llama 3.3 70B through Groq."]],
      ["Evaluation", ["Retrieval is measured with recall@3 and MRR on a 33-question test set. 12 tests run in CI."]],
    ],
    stats: [["33", "questions in the retrieval test set"], ["3", "chunks passed to the model"], ["12", "tests in CI"]],
    limits: ["No live demo."],
  },
  {
    slug: "lyra", title: "Lyra", ink: "#7a3b69", inkText: "#7a3b69", label: "Illustration, not model output",
    line: "Piano audio in, MIDI out: a CNN-BiLSTM with attention over Constant-Q spectrograms.",
    team: "TODO(owner): solo or team?",
    stack: ["PyTorch", "Librosa", "Constant-Q transform", "CNN", "BiLSTM", "Attention", "OMAPS"],
    links: [["Code", "https://github.com/yaadhuu/Lyra-Audio_to_MIDI-Converter"]],
    sections: [
      ["What it does", ["Turns a recording of piano into MIDI notes across all 88 keys."]],
      ["How it works", ["Audio becomes 84-bin Constant-Q spectrograms. A CNN-BiLSTM model with attention maps them to the 88 piano keys.", "Trained in PyTorch on OMAPS. Only about 2% of labels are positive, so the loss is weighted."]],
      ["Results", ["On validation: frame-level F1 0.53 and precision 0.67."]],
    ],
    stats: [["0.53", "frame-level F1 (validation)"], ["0.67", "precision (validation)"], ["88", "piano keys"]],
    limits: ["Validation numbers only; frame-level F1 is 0.53."],
  },
  {
    slug: "dithering", title: "Dithering Web", ink: "#121212", inkText: "#121212", label: "Illustration",
    line: "Upload an image and turn continuous tone into pixel patterns, in the browser.",
    team: "TODO(owner): solo or team?",
    stack: ["Web", "Client-side image processing"],
    links: [["Code", "https://github.com/yaadhuu/Dithering-software"]],
    sections: [
      ["What it does", ["Upload an image and convert its continuous tone into pixel patterns, entirely in the browser."]],
    ],
    stats: [],
    limits: ["No public demo link yet."],
    todo: ["Public URL", "Stack details"],
  },
];

export const bySlug = (slug: string) => projects.find(p => p.slug === slug);

// Scene 10: smaller projects. Facts only from codex/PORTFOLIO_PLAN.md section 9 "More work".
export type More = {slug: string; title: string; line: string; stack: string[]; links: [label: string, href: string][]; note?: string};
export const more: More[] = [
  {slug: "compparity", title: "CompParity", line: "Compensation data normalised to a shared 8-level ladder, with P25, P50 and P75 and deduplication.",
    stack: ["Next.js 16", "TypeScript", "Prisma", "Neon", "Vercel"], links: [["Live", "https://comp-parity-main.vercel.app"], ["Code", "https://github.com/yaadhuu/comp-parity"]]},
  {slug: "ozilly", title: "Ozilly", line: "Content-based movie recommender: cosine similarity, 18 recommendations with TMDB posters.",
    stack: ["Python", "Streamlit"], links: [["Live", "https://weds2isikahulmykbeldox.streamlit.app/"], ["Code", "https://github.com/yaadhuu/ozilly"]]},
  {slug: "ocr-glasses", title: "Multilingual OCR glasses", line: "Assistive glasses for visually impaired users: reads printed text in 15+ languages aloud.",
    stack: ["OpenCV", "PaddleOCR", "YOLO / CNN", "FastText", "Text to speech"], links: [],
    note: "Team project with Aswin M Raj Narayanan, Abhinav S P, Adithya Mohanan and Devanand M. TODO(owner): your own part."},
  {slug: "primetrade", title: "PrimeTrade.ai CLI", line: "Binance Futures Testnet from the command line: market, limit and stop-limit orders.",
    stack: ["Python", "Pydantic", "pytest"], links: [], note: "Testnet only. TODO(owner): confirm the repository link."},
  {slug: "devos", title: "DevOS", line: "Tasks, notes and focus sessions on an Express API, with a Neo4j graph and a Cypher query browser.",
    stack: ["Express", "Neo4j", "Cypher"], links: [["Code", "https://github.com/yaadhuu/DevOs"]]},
];

// Site-wide facts. Source: resume (2026) and codex/PORTFOLIO_PLAN.md §9.
// Privacy: the phone number on the resume never goes on the site or in this repo.

export const person = {
  name: "Yadhu Krishna", // shown on load; the e slides in on scroll
  display: "Yeadhu Krishna",
  // Voice: confident, specific, no buzzwords. One thread runs through the site: systems you can check.
  statement: "I build intelligent systems you can check.",
  tagline: "Machine learning, LLM applications and the software that carries them into production.",
  bio: "I work where models meet products: retrieval pipelines, forecasting systems and the backends and interfaces around them. My rule is simple. If a system makes a decision, it should be able to show why.",
  education: "B.Tech Computer Science and Engineering · VIT-AP University · 2023–2027 · CGPA 8.45",
  school: "Computer Science, VIT-AP · Class of 2027",
  availability: "Open to full-time roles from 2027",
  location: "Calicut, India",
  timezone: "Asia/Kolkata",
  email: "yeadhukrishna.p@gmail.com",
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Lab", href: "/lab" },
  { label: "Resume", href: "/resume" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const links = [
  { label: "GitHub", href: "https://github.com/yaadhuu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yadhu-krishna-6424972bb" },
  { label: "LeetCode", href: "https://leetcode.com/u/yaadhuu/" },
  { label: "Cosmos", href: "https://cosmos.so/yaadhuu" },
];

// Horizon: one thesis, then three systems that prove it.
export const thesis = "Every system I build can explain its decisions.";

export const evidence = [
  { line: "A flood alert that states its reason.", project: "TrueFlood", slug: "trueflood", metric: "F1 0.90, 99% recall" },
  { line: "A support reply that shows its evidence.", project: "SupportLens Copilot", slug: "supportlens", metric: "In progress" },
  { line: "An answer that cites its page.", project: "StudyMind AI", slug: "studymind-ai", metric: "Hybrid search, 33-question eval" },
];

// Capabilities: what a hiring team gets. Each one names its proof.
export const capabilities = [
  {
    id: "llm", title: "LLM applications and retrieval",
    summary: "Retrieval pipelines that ground a model in real documents, hybrid search tuned against an evaluation set, and tool calling with a human in the loop.",
    proof: [{ label: "StudyMind AI", href: "/work/studymind-ai" }, { label: "SupportLens Copilot", href: "/work/supportlens" }, { label: "Closira", href: "https://github.com/yaadhuu/closira" }],
    tools: ["Python", "LangChain", "Hugging Face", "ChromaDB", "Llama 3.3", "Groq", "BM25", "Prompt engineering"],
  },
  {
    id: "ml", title: "Machine learning and deep learning",
    summary: "Models chosen against a baseline and validated the way they will be used: time-series cross-validation, losses for rare classes, and metrics reported as they are.",
    proof: [{ label: "TrueFlood", href: "/work/trueflood" }, { label: "Lyra", href: "/work/lyra" }, { label: "Forecasting at Zidio", href: "#about" }],
    tools: ["scikit-learn", "PyTorch", "TensorFlow", "Pandas", "NumPy", "Librosa", "ARIMA", "LSTM"],
  },
  {
    id: "backend", title: "Backend and production engineering",
    summary: "APIs, data models and pipelines built to hold up in use: typed validation, tests in CI, containers and cloud deployment.",
    proof: [{ label: "TrueFlood · 38 tests", href: "/work/trueflood" }, { label: "StudyMind · 12 tests", href: "/work/studymind-ai" }, { label: "Trading bot", href: "https://github.com/yaadhuu/primetrade.ai" }],
    tools: ["FastAPI", "Flask", "PostgreSQL", "SQLite", "MQTT", "Docker", "GitHub Actions", "AWS"],
  },
  {
    id: "interface", title: "Interfaces that make models legible",
    summary: "Front ends that turn a model's output into something a person can read and question: dashboards, 3D semantic search and this site.",
    proof: [{ label: "Bliss · 1st at MLH", href: "/work/bliss" }, { label: "Forecast dashboard", href: "#about" }, { label: "Dithering Lab", href: "/lab" }],
    tools: ["Next.js", "TypeScript", "React", "three.js", "Streamlit", "Tailwind"],
  },
];

export const highlights = [
  { value: 2, suffix: "", label: "machine learning internships" },
  { value: 1, suffix: "st", label: "place, MLH Hack Day Amaravati" },
  { value: 227, suffix: "", label: "LeetCode problems solved" },
  { value: 5, suffix: "", label: "industry certifications" },
];

export const interests = ["Retrieval-augmented generation", "LLM agents and tool calling", "Generative AI", "Deep learning for audio and time series", "Evaluation and explainability"];

export const music = "Away from the keyboard I play guitar in a band. That is where Lyra came from: I wanted software that could hear what I play.";

// Between sections, a single line worth slowing down for.
export const quote = { text: "What I cannot create, I do not understand.", by: "Richard Feynman" };

export const experience = [
  { role: "Data Science and Machine Learning Intern", org: "Zidio Development", when: "Jun – Jul 2025", where: "Remote",
    what: "Forecast financial time series with ARIMA, SARIMA, Prophet and LSTM, modelled volatility with GARCH and compared models on RMSE and MAE. Built a dashboard that brings trends, forecasts, volatility and anomalies into one view." },
  { role: "Machine Learning Intern", org: "CompileIT", when: "Apr – Jun 2025", where: "Remote",
    what: "Built reusable preprocessing in Pandas and NumPy, trained and evaluated scikit-learn models, and connected them to backend REST APIs so the product could use their predictions." },
  { role: "Open Source Contributor", org: "GirlScript Summer of Code", when: "May – Oct 2025", where: "Remote",
    what: "Contributed fixes and features to open-source projects through the programme's review cycle." },
  { role: "Technical Team Member", org: "Null Chapter, VIT-AP", when: "Sep 2024 – now", where: "Amaravati",
    what: "Organise technical events, workshops and hackathons on programming, cybersecurity and AI, from planning and technical setup to hands-on support for participants." },
  { role: "Event Management", org: "Malayalam Association, VIT-AP", when: "Campus", where: "Amaravati",
    what: "Plan and run the association's cultural and community events: scheduling, venues, volunteers and coordination on the day." },
];

// Issuer marks: a Simple Icons slug where one exists, otherwise a typeset wordmark.
export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", mark: "aws", area: "Cloud" },
  { name: "Generative AI Professional Certificate", issuer: "IBM", mark: "IBM", area: "Generative AI" },
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI and Stanford · Andrew Ng", mark: "coursera", area: "Machine learning" },
  { name: "Machine Learning in Production", issuer: "DeepLearning.AI", mark: "coursera", area: "MLOps" },
  { name: "Building LLM Applications with Prompt Engineering", issuer: "NVIDIA Deep Learning Institute", mark: "nvidia", area: "LLMs" },
];

// Further work: the strongest repositories beyond the case studies.
export const archive = [
  { name: "RULForge", line: "Explainable predictive maintenance on NASA turbofan data: remaining useful life, explained.", stack: "Python · ML · RAG", year: "2026", status: "In progress", code: "https://github.com/yaadhuu/RULForge" },
  { name: "Awaaz", line: "Keeps critical facts intact when a voice connection breaks up. Hackathon build.", stack: "TypeScript · Speech AI", year: "2026", live: "https://awaaz-gnani.vercel.app", code: "https://github.com/yaadhuu/Awaaz" },
  { name: "Closira", line: "Customer support agent grounded in clinic SOPs, with lead qualification and escalation.", stack: "Python · Groq · LLM", year: "2026", code: "https://github.com/yaadhuu/closira" },
  { name: "CompParity", line: "Compensation compared by seniority level instead of job title.", stack: "TypeScript · Data", year: "2026", live: "https://comp-parity-main.vercel.app", code: "https://github.com/yaadhuu/comp-parity" },
  { name: "Tesla forecasting API", line: "LSTM, ARIMA, SARIMA, Prophet and GARCH behind one FastAPI service.", stack: "Python · FastAPI · Time series", year: "2025", code: "https://github.com/yaadhuu/tesla-stock-forecast" },
  { name: "Futures trading bot", line: "MARKET, LIMIT and STOP-LIMIT orders on Binance testnet, validated and fully logged.", stack: "Python · Pydantic", year: "2026", code: "https://github.com/yaadhuu/primetrade.ai" },
  { name: "Ozilly", line: "Content-based movie recommender with live TMDB posters and metadata.", stack: "Python · Streamlit · ML", year: "2026", live: "https://weds2isikahulmykbeldox.streamlit.app/", code: "https://github.com/yaadhuu/ozilly" },
  { name: "DevOS", line: "Developer workspace on a live Neo4j graph, with a built-in Cypher browser.", stack: "JavaScript · Neo4j", year: "2026", live: "https://dev-os-five.vercel.app", code: "https://github.com/yaadhuu/DevOs" },
  { name: "SQuest", line: "Summarise long text, then question it: BART and RoBERTa chained with LangChain.", stack: "Python · NLP · LangChain", year: "2025", code: "https://github.com/yaadhuu/SQuest" },
  { name: "Durga SafeConnect", line: "Safety app with one-tap SOS, live location sharing and emergency contacts.", stack: "Dart · Flutter", year: "2026", code: "https://github.com/yaadhuu/Durga-Women-Safety-App" },
];

// Coding platforms. LeetCode snapshot 2026-12-04; refresh before launch.
export const coding = [
  { platform: "LeetCode", handle: "yaadhuu", href: "https://leetcode.com/u/yaadhuu/",
    stats: [{ value: "227", label: "solved" }, { value: "113", label: "easy" }, { value: "98", label: "medium" }, { value: "16", label: "hard" }, { value: "42", label: "day streak" }] },
  { platform: "GitHub", handle: "yaadhuu", href: "https://github.com/yaadhuu", stats: [] }, // TODO(owner): repo / contribution numbers
];

// Resume skills, grouped as on the PDF resume.
export const skills = [
  { group: "Languages", items: "Python, SQL, Java, C++, JavaScript, TypeScript" },
  { group: "Machine learning", items: "Supervised learning, deep learning (CNN, LSTM), time-series forecasting, feature engineering, model evaluation and deployment" },
  { group: "LLMs and AI", items: "RAG, embeddings, vector search, BM25, LangChain, Hugging Face, prompt engineering, tool calling, LLM APIs (Groq)" },
  { group: "Libraries", items: "scikit-learn, PyTorch, TensorFlow, Pandas, NumPy, Matplotlib, Librosa" },
  { group: "Engineering", items: "FastAPI, Flask, REST APIs, MQTT, system design, data structures and algorithms, CI/CD" },
  { group: "Data and tools", items: "PostgreSQL, SQLite, Neo4j, ChromaDB, Git, GitHub Actions, Pytest, Docker, AWS" },
];

// Home page copy. Every fact comes from codex/PORTFOLIO_PLAN.md section 9; gaps stay TODO(owner).
export const person = {
  name: "Yadhu Krishna",
  line: "Computer Science student building machine-learning systems.",
  facts: "B.Tech CSE · VIT-AP · 2023–2027 · Kerala, IN",
  tagline: "Engineering is art.",
  statement: "Building intelligent systems from neural architectures to scalable interfaces.",
  email: "yeadhukrishna.p@gmail.com",
};


export const links = [
  ["GitHub", "https://github.com/yaadhuu"],
  ["LinkedIn", "https://www.linkedin.com/in/yadhu-krishna-6424972bb"],
  ["LeetCode", "https://leetcode.com/u/yaadhuu/"],
  ["Cosmos", "https://cosmos.so/yaadhuu"],
  ["Instagram", "https://www.instagram.com/yaadhu__"],
] as const;

export const chapters = ["01 / Intro", "02 / Interests", "03 / Work", "03.1 / Bliss", "03.2 / TrueFlood", "03.3 / FedSentry", "03.4 / StudyMind AI", "03.5 / Lyra", "03.6 / Dithering Web", "04 / More work", "05 / So far", "06 / Contact"];

// Illustration only: a smooth seasonal level with one flood peak. Not gauge data.
export function riverSeries(width = 1000, height = 360, threshold = 0.62) {
  const n = 140, pts: [number, number][] = [];
  let cross = width;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const v = 0.3 + 0.06 * Math.sin(t * 12) + 0.035 * Math.sin(t * 31 + 1) + 0.42 * Math.exp(-(((t - 0.72) / 0.07) ** 2));
    const x = t * width;
    if (v >= threshold && cross === width) cross = x;
    pts.push([x, height - v * height]);
  }
  const line = pts.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join("");
  return {line, area: line + `L${width} ${height}L0 ${height}Z`, cross, thresholdY: height - threshold * height, width, height};
}

// Scene 11: So far. Resume first (codex/PORTFOLIO_PLAN.md section 9); GSSoC confirmed by the owner 2026-12-06.
export const sofar: [when: string, what: string][] = [
  ["2023–2027", "B.Tech Computer Science and Engineering at VIT-AP University. CGPA 8.45 out of 10."],
  ["Mar–Jun 2025", "Machine Learning Intern at CompileIT, remote. Cleaned and prepared datasets with Pandas and NumPy, built reusable preprocessing, trained scikit-learn models and connected them to REST APIs."],
  ["Jun–Aug 2025", "Data Science and Machine Learning Intern at Zidio Development, remote. Forecast financial time series with ARIMA, SARIMA, Prophet and LSTM, modelled volatility with GARCH, and built a dashboard for trends, forecasts and anomalies."],
  ["May–Oct 2025", "Open source contributor, GirlScript Summer of Code (GSSoC). Contributed to community projects on GitHub through issues and pull requests, working with maintainers on reviews."],
  ["Sep 2024–now", "Technical Team Member, Null Chapter Club, VIT-AP. Organises technical events, workshops and hackathons in programming, cybersecurity and AI."],
  ["Honour", "1st place with team ACDC at MLH Hacktoberfest Hack Day Amaravati, with Bliss. Built in one day by a team of four."],
];
export const leetcode = {date: "2026-12-04", stats: [["227", "problems solved on LeetCode"], ["42", "days, longest streak"], ["177", "active days in the past year"]] as [string, string][]};
export const certifications = ["AWS Certified Cloud Practitioner", "IBM Generative AI Professional Certificate", "Machine Learning in Production (DeepLearning.AI)", "Building LLM Applications with Prompt Engineering (NVIDIA)", "MATLAB Onramp (MathWorks)"];

// About and resume. Resume skills, plan section 9.
export const skills: [group: string, items: string][] = [
  ["Languages", "Python, SQL, Java, C++, JavaScript"],
  ["Machine learning", "Deep learning (CNN, LSTM), time-series forecasting, feature engineering, model evaluation"],
  ["Libraries", "scikit-learn, PyTorch, TensorFlow, Pandas, NumPy, Matplotlib, Seaborn, Librosa"],
  ["AI and LLMs", "RAG, Hugging Face, LangChain, embeddings, BM25, prompt engineering, Groq API, NLP"],
  ["Software", "FastAPI, Flask, REST APIs, MQTT, data structures and algorithms, OOP, CI/CD"],
  ["Data and tools", "PostgreSQL, SQLite, ChromaDB, Git, GitHub Actions, Pytest, Docker, AWS"],
];

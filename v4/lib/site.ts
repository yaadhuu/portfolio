// Site-wide facts. Source: resume (2026) and codex/PORTFOLIO_PLAN.md §9.
// Privacy: the phone number on the resume never goes on the site or in this repo.

export const person = {
  name: "Yadhu Krishna", // shown on load; the e slides in on scroll
  display: "Yeadhu Krishna",
  role: "AI Engineer",
  // Voice: plain, specific, a little dry. Every line ties back to "AI that shows its work".
  tagline: "Models, the software around them, and the odd bit of art.",
  bio: "I build AI that shows its work: forecasts that give their reason, answers that cite their page, and the software that puts them in front of people.",
  study: "CSE, VIT-AP ’27",
  now: "Final year, open to 2027 roles",
  education: "B.Tech CSE · VIT-AP University · 2023–2027 · CGPA 8.45",
  location: "Calicut, Kerala",
  timezone: "Asia/Kolkata",
  email: "yeadhukrishna.p@gmail.com",
};

// Hero ticker: what I work on, most important first.
export const focus = ["Generative AI", "LLMs & RAG", "Machine learning", "Computer vision", "Explainable AI", "Full-stack software"];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Lab", href: "/lab" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const links = [
  { label: "GitHub", href: "https://github.com/yaadhuu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yadhu-krishna-6424972bb" },
  { label: "LeetCode", href: "https://leetcode.com/u/yaadhuu/" },
  { label: "Cosmos", href: "https://cosmos.so/yaadhuu" },
];

// Horizon section: one thesis, then the three projects that prove it.
// Every project's common thread is ML that explains itself.
export const thesis = "I build machine learning that shows its work.";

export const evidence = [
  { line: "A flood alert that states its reason.", project: "TrueFlood", slug: "trueflood", metric: "F1 0.90, 99% recall" },
  { line: "An answer that cites its page.", project: "StudyMind AI", slug: "studymind-ai", metric: "Hybrid search, 33-question eval" },
  { line: "A photo search that shows where it looked.", project: "Bliss", slug: "bliss", metric: "1st place, MLH Hack Day" },
];

export const experience = [
  { role: "Data Science and ML Intern", org: "Zidio Development", when: "Jun–Aug 2025", where: "Remote",
    what: "Forecast financial time series with ARIMA, SARIMA, Prophet and LSTM; modelled volatility with GARCH; built a dashboard for trends, forecasts and anomalies." },
  { role: "Machine Learning Intern", org: "CompileIT", when: "Mar–Jun 2025", where: "Remote",
    what: "Built reusable preprocessing in Pandas and NumPy, trained and evaluated scikit-learn models, and connected them to backend REST APIs." },
  { role: "Open Source Contributor", org: "GirlScript Summer of Code", when: "May–Oct 2025", where: "Remote", what: "" },
  { role: "Technical Team Member", org: "Null Chapter Club, VIT-AP", when: "Sep 2024–present", where: "Amaravati",
    what: "Organise technical events, workshops and hackathons on programming, cybersecurity and AI." },
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "IBM Generative AI Professional Certificate",
  "Machine Learning in Production, DeepLearning.AI",
  "Building LLM Applications with Prompt Engineering, NVIDIA",
  "MATLAB Onramp, MathWorks",
];

// Coding platforms. LeetCode snapshot 2026-12-04; refresh before launch.
export const coding = [
  { platform: "LeetCode", handle: "yaadhuu", href: "https://leetcode.com/u/yaadhuu/",
    stats: [{ value: "227", label: "solved" }, { value: "98", label: "medium" }, { value: "16", label: "hard" }, { value: "42", label: "day streak" }] },
  { platform: "GitHub", handle: "yaadhuu", href: "https://github.com/yaadhuu", stats: [] }, // TODO(owner): repo / contribution numbers
];

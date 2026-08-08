export const FRAME_COUNT = 144;

export const SCROLL_COPY = [
  {
    title: "Code is my canvas.",
    body: "Building at the intersection of intelligence and interface.",
    align: "center" as const,
    range: [0, 0.25] as const,
  },
  {
    title: "From neural networks to pixel-perfect UIs.",
    body: "I architect full-stack systems - React frontends, Python ML pipelines, cloud-native backends.",
    align: "left" as const,
    range: [0.3, 0.55] as const,
  },
  {
    title: "Engineering with intention.",
    body: "AWS Certified - Open-source contributor - AI researcher.",
    align: "right" as const,
    range: [0.65, 0.9] as const,
  },
];

export const TECH_GROUPS = {
  Frontend: ["React", "Next.js", "Tailwind", "Vite", "Flutter"],
  Backend: ["Node.js", "REST APIs", "Firebase"],
  Languages: ["Python", "Java", "JavaScript", "TypeScript", "C++", "SQL", "R", "MATLAB"],
  "AI/ML": ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "Transformers", "NLP", "Groq"],
  "Cloud/DevOps": ["AWS", "Docker", "Git", "GitHub Actions"],
  Data: ["Streamlit", "Pandas", "Signal Processing"],
} as const;

export const PROJECTS = [
  {
    id: "neurobridge",
    title: "NeuroBridge",
    tagline: "AI Healthcare Assistant with context-aware memory",
    tags: ["React", "Groq", "LLMs", "Streamlit"],
    detail: {
      problem: "Clinical support tools were fragmented and lacked conversational memory.",
      solution: "Designed a context-retaining assistant combining medical retrieval and chain-of-thought constrained prompting.",
      architecture: "React interface, Groq LLM orchestration layer, and Streamlit diagnostics panel for rapid clinician validation.",
      tech: "React, Groq API, Streamlit, Vector Search",
      outcome: "Reduced response latency while improving contextual continuity for multi-turn consultations.",
    },
  },
  {
    id: "ozilly",
    title: "Ozilly",
    tagline: "Hybrid recommendation engine for cinephiles",
    tags: ["React", "Python", "Scikit-learn", "TMDB"],
    detail: {
      problem: "Generic movie recommendations missed user preference drift over time.",
      solution: "Implemented a hybrid model blending collaborative and content-based signals.",
      architecture: "React frontend, Python recommendation API, and TMDB metadata enrichment pipeline.",
      tech: "React, Python, Scikit-learn, TMDB API",
      outcome: "Boosted recommendation relevance and repeat session duration in user testing.",
    },
  },
  {
    id: "multilingual-ocr",
    title: "Multilingual OCR",
    tagline: "Cross-script character recognition at scale",
    tags: ["Python", "Transformers", "OpenCV"],
    detail: {
      problem: "Existing OCR systems struggled with mixed-script, noisy documents.",
      solution: "Built a script-aware OCR stack with transformer-based sequence decoding.",
      architecture: "OpenCV preprocessing, transformer recognizer, and post-processing language correction.",
      tech: "Python, Transformers, OpenCV, NLP",
      outcome: "Improved recognition reliability across low-contrast scans and multilingual datasets.",
    },
  },
  {
    id: "audio-midi",
    title: "Audio->MIDI",
    tagline: "Polyphonic audio transcription via DSP + ML",
    tags: ["PyTorch", "DSP", "Spectral Analysis"],
    detail: {
      problem: "Polyphonic transcription often failed in dense harmonic passages.",
      solution: "Combined spectral feature engineering with temporal deep learning inference.",
      architecture: "Signal conditioning, PyTorch pitch estimation model, and MIDI event reconstruction.",
      tech: "PyTorch, DSP, Spectral Analysis",
      outcome: "Achieved cleaner transcriptions for layered instrument recordings.",
    },
  },
];

export const EXPERIENCE = [
  "CompileIT - Full-Stack Engineering Intern (Mar-Jun 2025)",
  "Zidio Development - Software Engineering Intern (Jun-Aug 2025)",
  "GSSOC 2025 - Open Source Contributor (May 2025 - Present)",
  "Null Chapter - Technical Team Member (Nov 2024 - Present)",
];

export const CERTIFICATIONS = [
  "AWS Solutions Architect Associate",
  "AWS Cloud Practitioner",
  "Deep Learning Specialization (Kaggle)",
  "NVIDIA: Building LLM Applications",
  "MATLAB Programming",
  "Flutter E-Commerce Development",
  "Affective Computing (NPTEL)",
];

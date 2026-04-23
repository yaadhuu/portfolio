export const PROJECTS = [
  {
    id: 'neurobridge',
    title: 'NeuroBridge',
    subtitle: 'Full-Stack AI Healthcare Assistant',
    tags: ['AI', 'Healthcare', 'LLM', 'Groq'],
    stack: ['React', 'Groq', 'Streamlit', 'Python'],
    description: 'Context-aware AI assistant with custom memory buffer for complex user data retention. Groq-powered LLM inference for sub-100ms response latency.',
    github: 'https://github.com/yaadhuu',
    demo: '#',
  },
  {
    id: 'ozilly',
    title: 'Ozilly',
    subtitle: 'Intelligent Movie Recommendation Engine',
    tags: ['ML', 'Recommendation', 'React'],
    stack: ['React', 'Python', 'Scikit-learn', 'TMDB API'],
    description: 'Hybrid-weighted filtering engine with semantic genre relationships and async React frontend fetching live TMDB metadata.',
    github: 'https://github.com/yaadhuu',
    demo: '#',
  },
  {
    id: 'multilingual-ocr',
    title: 'Multilingual OCR',
    subtitle: 'Multi-language Character Recognition System',
    tags: ['CV', 'Python', 'Transformers'],
    stack: ['Python', 'Computer Vision', 'Transformers', 'OpenCV'],
    description: 'OCR architecture for diverse linguistic character sets with noise-reduction and character segmentation for low-quality scan handling.',
    github: 'https://github.com/yaadhuu',
    demo: null,
  },
  {
    id: 'audio-to-midi',
    title: 'Audio-to-MIDI',
    subtitle: 'Polyphonic Audio Transcription System',
    tags: ['DSP', 'PyTorch', 'Signal Processing'],
    stack: ['Python', 'PyTorch', 'Signal Processing'],
    description: 'DSP pipeline transcribing polyphonic audio to MIDI via spectral analysis and pitch tracking across complex instrument frequencies.',
    github: 'https://github.com/yaadhuu',
    demo: null,
  }
];

export const EXPERIENCE = [
  {
    company: 'Zidio Development',
    role: 'Software Engineering Intern',
    period: 'Jun 2025 \u2013 Aug 2025',
    bullets: [
      'Large-scale data modeling for production full-stack apps',
      'Validated software features for data-centric insights',
    ],
  },
  {
    company: 'CompileIT',
    role: 'Full-Stack Engineering Intern',
    period: 'Mar 2025 \u2013 Jun 2025',
    bullets: [
      'End-to-end ML pipelines + high-throughput REST API integration',
      'Optimized latency via preprocessing + server-side caching',
    ],
  },
  {
    company: 'GSSOC 2025',
    role: 'Open Source Contributor',
    period: 'May 2025 \u2013 Present',
    bullets: [
      'High-performance UI components across global repos',
      'Full PR lifecycle management with modular design + unit tests',
    ],
  },
  {
    company: 'Null Chapter (VIT)',
    role: 'Technical Team Member',
    period: 'Nov 2024 \u2013 Present',
    bullets: [
      'Technical events, workshops, coding competitions',
      'Internal tooling and campus-wide technical projects',
    ],
  },
];

export const SKILLS = {
  frontend: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vite', 'Flutter'],
  backend: ['Node.js', 'REST APIs', 'AWS', 'Docker', 'Firebase', 'Git'],
  languages: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'R', 'MATLAB'],
  ai: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'NLP', 'Transformers', 'Groq'],
};

export const CERTS = [
  { name: 'AWS Solutions Architect Associate', issuer: 'Amazon Web Services' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services' },
  { name: 'Building LLM Applications', issuer: 'NVIDIA DLI' },
  { name: 'Deep Learning Specialization', issuer: 'Kaggle' },
  { name: 'Affective Computing', issuer: 'NPTEL' },
  { name: 'MATLAB Programming', issuer: 'MathWorks' },
];

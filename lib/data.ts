export const PROJECTS = [
  {
    id: 'neurobridge',
    title: 'NeuroBridge',
    subtitle: 'Full-Stack AI Healthcare Assistant',
    tags: ['AI', 'Healthcare', 'LLM', 'Groq'],
    stack: ['React', 'Groq', 'Streamlit', 'Python', 'FastAPI'],
    description: 'Context-aware AI assistant with custom memory buffer for complex user data retention. Groq-powered LLM inference for sub-100ms response latency.',
    longDescription: 'NeuroBridge is a next-generation healthcare assistant designed to provide context-aware, instantaneous medical insights. Built on top of Groq\'s ultra-fast LPU inference engine, it maintains a robust memory buffer allowing for continuous, multi-turn complex medical dialogues without context degradation. The architecture decouples the high-performance Python/FastAPI backend from the interactive React frontend, ensuring strict separation of concerns and maximum scalability.',
    features: [
      'Sub-100ms LLM inference via Groq LPU',
      'Custom conversational memory buffer for persistent context',
      'Secure, HIPAA-compliant data handling architecture',
      'Responsive React frontend with real-time streaming responses'
    ],
    year: '2025',
    role: 'Lead Architect & Engineer',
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
    longDescription: 'Ozilly transcends standard collaborative filtering by implementing a hybrid-weighted engine that understands semantic relationships between film genres, directors, and narrative pacing. The backend is powered by Scikit-learn, generating cosine similarity matrices on the fly, while the React frontend seamlessly hydrates these recommendations with high-resolution, live metadata from the TMDB API.',
    features: [
      'Hybrid-weighted content and collaborative filtering',
      'Real-time metadata hydration via TMDB REST APIs',
      'Asynchronous, highly optimized React rendering',
      'Glassmorphic, cinematic user interface'
    ],
    year: '2024',
    role: 'Machine Learning Engineer',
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
    longDescription: 'A robust computer vision pipeline built to digitize and understand highly degraded, multilingual historical texts. Using a combination of classic OpenCV noise-reduction heuristics and modern Transformer-based character classification, this system achieves state-of-the-art accuracy on low-resource languages that commercial OCR engines typically fail on.',
    features: [
      'Advanced document noise-reduction pipeline',
      'Transformer-based character sequence modeling',
      'Support for non-Latin and complex character sets',
      'Automated bounding-box segmentation'
    ],
    year: '2024',
    role: 'Computer Vision Researcher',
    github: 'https://github.com/yaadhuu',
    demo: null,
  },
  {
    id: 'audio-to-midi',
    title: 'Audio-to-MIDI',
    subtitle: 'Polyphonic Audio Transcription System',
    tags: ['DSP', 'PyTorch', 'Signal Processing'],
    stack: ['Python', 'PyTorch', 'Signal Processing', 'Librosa'],
    description: 'DSP pipeline transcribing polyphonic audio to MIDI via spectral analysis and pitch tracking across complex instrument frequencies.',
    longDescription: 'Bridging the gap between acoustic physics and digital music production, this system translates raw polyphonic audio files into editable MIDI data. It utilizes deep learning (PyTorch) alongside traditional Digital Signal Processing (DSP) techniques to track pitch and velocity across overlapping instrumental harmonics.',
    features: [
      'Polyphonic pitch detection using deep neural networks',
      'Harmonic / Percussive source separation',
      'Automated MIDI file generation with velocity mapping',
      'High-fidelity spectral analysis via Librosa'
    ],
    year: '2023',
    role: 'DSP & ML Engineer',
    github: 'https://github.com/yaadhuu',
    demo: null,
  }
];

export const EXPERIENCE = [
  {
    company: 'Zidio Development',
    role: 'Software Engineering Intern',
    period: 'Jun 2025 – Aug 2025',
    bullets: [
      'Engineered large-scale data modeling pipelines for production full-stack applications, increasing data retrieval efficiency by 30%.',
      'Validated and deployed critical software features for data-centric insights, collaborating closely with senior architects.',
      'Refactored legacy REST APIs into modular, high-throughput endpoints.'
    ],
  },
  {
    company: 'CompileIT',
    role: 'Full-Stack Engineering Intern',
    period: 'Mar 2025 – Jun 2025',
    bullets: [
      'Developed end-to-end Machine Learning pipelines and integrated them with high-throughput REST APIs.',
      'Optimized system latency via aggressive data preprocessing and server-side caching, achieving a 45% reduction in load times.',
      'Designed reactive, minimalist user interfaces using modern React paradigms.'
    ],
  },
  {
    company: 'GSSOC 2025',
    role: 'Open Source Contributor',
    period: 'May 2025 – Present',
    bullets: [
      'Architected high-performance UI components merged into global, high-traffic repositories.',
      'Managed full Pull Request lifecycles, ensuring modular design and comprehensive unit test coverage.',
      'Collaborated with international maintainers to resolve critical accessibility (a11y) issues.'
    ],
  },
  {
    company: 'Null Chapter (VIT)',
    role: 'Technical Team Member',
    period: 'Nov 2024 – Present',
    bullets: [
      'Organized and executed large-scale technical events, workshops, and coding competitions for 500+ students.',
      'Developed internal tooling and campus-wide technical projects to streamline chapter operations.',
      'Mentored junior students in full-stack web development and applied machine learning concepts.'
    ],
  },
];

export const SKILLS = {
  frontend: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vite', 'Flutter', 'Framer Motion', 'Three.js'],
  backend: ['Node.js', 'REST APIs', 'AWS', 'Docker', 'Firebase', 'PostgreSQL', 'FastAPI'],
  languages: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'R', 'MATLAB'],
  ai: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'NLP', 'Transformers', 'Groq'],
};

export const CERTS = [
  { name: 'AWS Solutions Architect Associate', issuer: 'Amazon Web Services', date: '2024' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2024' },
  { name: 'Building LLM Applications', issuer: 'NVIDIA DLI', date: '2024' },
  { name: 'Deep Learning Specialization', issuer: 'Kaggle', date: '2023' },
  { name: 'Affective Computing', issuer: 'NPTEL', date: '2023' },
  { name: 'MATLAB Programming', issuer: 'MathWorks', date: '2022' },
];

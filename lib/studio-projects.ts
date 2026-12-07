export const studioProjects = [
  {
    id: "dithering", name: "Dithering Web", category: "Creative tools", kind: "dither",
    tagline: "A different way to see.", description: "Turning everyday images into expressive pixel artwork. A browser-based exploration of texture, contrast, and creative image processing.",
    repo: "https://github.com/yaadhuu/Dithering-software", stack: ["Image processing", "Web", "Creative coding"],
    question: "How can an image-processing technique become a tool for creative expression?",
    approach: "An upload-and-transform workflow makes dithering approachable. Images are reinterpreted through pixel patterns and tonal contrast, keeping the experience focused on experimentation.",
    details: ["Upload an image directly in the browser", "Transform continuous tones into pixel patterns", "Explore texture and contrast through image stylization"],
    note: "The visual here is an original illustration of the project's image-processing idea.",
  },
  {
    id: "lyra", name: "Lyra", category: "Machine learning", kind: "audio",
    tagline: "From sound to structure.", description: "An audio-to-MIDI research project that translates recordings into note predictions using spectrograms and CNN–LSTM models.",
    repo: "https://github.com/yaadhuu/Lyra-Audio-to-MIDI-Converter", stack: ["Python", "CNN–LSTM", "Librosa"],
    question: "How do you turn the complexity of recorded sound into editable musical notes?",
    approach: "Audio is converted into Constant-Q Transform spectrograms. Convolutional layers extract features, while LSTM layers model how those features change over time. The output represents note activations across 88 piano keys.",
    details: ["Audio preparation and CQT feature extraction", "CNN, CNN–LSTM, and hybrid model experiments", "Training, evaluation, and MIDI prediction pipelines"],
    note: "The piano-roll illustration represents the transcription process; it is not a measured model output.",
  },
  {
    id: "devos", name: "DevOS", category: "Full-stack", kind: "graph",
    tagline: "Make room for deep work.", description: "A developer workspace for tasks, notes, and focus sessions, backed by a Neo4j graph with an interactive Cypher query browser.",
    repo: "https://github.com/yaadhuu/DevOs", stack: ["JavaScript", "Express", "Neo4j"],
    question: "What happens when a developer's everyday workspace is connected by a graph?",
    approach: "The frontend connects task management and a Pomodoro timer to an Express API. Tasks and focus sessions are persisted in Neo4j; a separate query browser reveals relationships through an interactive graph.",
    details: ["Task creation and completion through REST endpoints", "Focus-session persistence in Neo4j", "Cypher query interface with graph visualization and node inspection"],
    note: "An original visual interpretation of the workspace and graph architecture.",
  },
] as const;

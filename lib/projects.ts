export interface Project {
    id: string;
    title: string;
    subtitle: string;
    role: string;
    timeline: string;
    description: string;
    problem: string;
    solution: string;
    challenges: string;
    outcome: string;
    techStack: string[];
    link: string;
    github?: string;
    blurb: string; // Short description for the list view
}

export const featuredProjects: Project[] = [
    {
        id: "neurobridge",
        title: "NeuroBridge",
        subtitle: "Bridging Minds & Machines",
        role: "Lead Machine Learning Engineer",
        timeline: "2024",
        blurb: "An advanced brain-computer interface (BCI) interpreting EEG signals for communicative synthesis.",
        description: "NeuroBridge represents a leap in accessible technology, translating raw EEG neural activity into digital commands and synthesized speech.",
        problem: "Individuals with severe motor impairments or locked-in syndrome struggle to communicate efficiently using traditional eye-tracking or mechanical inputs.",
        solution: "A lightweight, transformer-based EEG decoding pipeline that predicts user intent in real-time, interfaced with a predictive text engine.",
        challenges: "Signal noise filtering and achieving low-latency inference on edge devices were the primary technical hurdles.",
        outcome: "Achieved 92% accuracy in intent classification with <50ms latency.",
        techStack: ["Python", "PyTorch", "MNE-Python", "Next.js", "WebSockets"],
        link: "/projects/neurobridge"
    },
    {
        id: "moodmagic",
        title: "MoodMagic",
        subtitle: "Emotional Intelligence for Spotify",
        role: "UX Engineer & Data Scientist",
        timeline: "2023",
        blurb: "An AI-powered music curator that adapts playlists based on real-time emotional and contextual analysis.",
        description: "MoodMagic moves beyond collaborative filtering, using NLP analysis of lyrics and audio feature extraction to match music to the user's exact current state.",
        problem: "Standard recommendation algorithms often trap users in feedback loops, failing to account for sudden mood shifts or specific atmospheric needs.",
        solution: "An intelligent agent that analyzes localized weather, time of day, and user text input to query a vector database of song embeddings.",
        challenges: "Designing a vector search infrastructure that scales to millions of tracks while maintaining sub-second query times.",
        outcome: "Deployed to 500+ beta testers; 40% increase in session duration compared to standard listening.",
        techStack: ["React", "Spotify API", "Flask", "Pinecone", "OpenAI"],
        link: "/projects/moodmagic"
    },
    {
        id: "tesla-forecaster",
        title: "Tesla Insight",
        subtitle: "Predictive Financial Modeling",
        role: "Data Scientist",
        timeline: "2023",
        blurb: "LSTM-based neural network architecture for high-frequency stock price trajectory prediction.",
        description: "A deep learning study exploring the non-linear dynamics of volatile market assets using long short-term memory networks.",
        problem: "Classical ARIMA models fail to capture the complex, non-linear dependencies in hyper-volatile stocks like TSLA.",
        solution: "A multi-layered LSTM architecture trained on 10 years of OHLC data, sentiment analysis from financial news, and macroeconomic indicators.",
        challenges: "Preventing overfitting on historical data and handling the stochastic nature of market news sentiment.",
        outcome: "Model outperformed baseline moving averages by 15% in directional accuracy over a 30-day testing window.",
        techStack: ["Python", "TensorFlow", "Keras", "Pandas", "Plotly"],
        link: "/projects/tesla-forecaster"
    },
    {
        id: "movie-recommender",
        title: "CineGpt",
        subtitle: "Semantic Content Discovery",
        role: "Full Stack Developer",
        timeline: "2024",
        blurb: "A hybrid recommendation engine combining collaborative filtering with LLM-based semantic search.",
        description: "Reimagining movie discovery by allowing users to describe the 'vibe' or 'plot' they want, rather than just clicking genres.",
        problem: "Keyword search is limiting. Users often want a movie that 'feels like Inception but funny', which traditional metadata search cannot satisfy.",
        solution: "Embeddings-based semantic search using OpenAI's ADA model, mapped against a curated dataset of 50,000 films.",
        challenges: "Vectorizing a massive dataset and optimizing the cosine similarity search for a seamless user experience.",
        outcome: "A fully functional web app delivering hyper-specific recommendations that standard platforms miss.",
        techStack: ["Next.js", "TypeScript", "Supabase", "OpenAI Embeddings"],
        link: "/projects/movie-recommender"
    }
];

export const personalInfo = {
  name: "Masna Goutham Kumar",
  roles: [
    "Full Stack Developer",
    "AI Systems Engineer",
    "Backend Developer",
    "UI/UX Engineer",
  ],
  tagline: "Building scalable systems at the intersection of AI and elegant interfaces.",
  bio: "I'm a Computer Science student passionate about crafting high-performance full-stack systems and intelligent AI-powered applications. I thrive at the crossroads of clean architecture and thoughtful design — turning complex problems into seamless digital experiences.",
  email: "goutham7819@gmail.com",
  phone: "+91 72075 62859",
  location: "Warangal, India",
  availableForWork: true,
  avatar: "/Profile.png",
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/GouthamA15", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/masna-goutham-kumar", icon: "linkedin" },
];

export const education = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science",
    institution: "KUCET — Kakatiya University College of Engineering & Technology",
    period: "2023 — 2027",
    description: "Specializing in Data Science, distributed computing, and modern software engineering. Active in research on AI pipelines and campus-scale platforms.",
    current: true,
  },
  {
    id: "intermediate",
    degree: "Intermediate (MPC)",
    institution: "SR NVB Junior College",
    period: "2021 — 2023",
    description: "Completed intermediate education with Mathematics, Physics, and Chemistry stream. Developed a strong analytical foundation and early interest in programming.",
    current: false,
  },
  {
    id: "school",
    degree: "Secondary Education",
    institution: "Scholars High School",
    period: "2021",
    description: "Completed secondary education with strong foundations in mathematics and science.",
    current: false
  }
];

export const projects = [
  {
    id: "queryguard",
    title: "QueryGuard",
    role: "AI Systems & Backend Engineer",
    image: "/projects/queryguard-portfolio.png",
    description:
      "An AI-agent database firewall and MCP (Model Context Protocol) proxy for secure database interactions. Enforces safety policies with real-time SQL inspection while preventing excessive token burn during agent workflows.",
    stack: ["MCP", "SQL", "AI Agents", "Security Proxy"],
    github: "https://github.com/GouthamA15/QueryGuard",
    live: "",
    featured: true,
  },
  {
    id: "vidbolt-stream",
    title: "VidBolt-Stream",
    role: "Full Stack Developer",
    image: "/projects/vidbolt-stream.png",
    description:
      "A cinema-grade movie streaming platform engineered for instant live search, adaptive theater controls, lights-off mode, personal watchlists, and an env-secured API proxy for responsive desktop and mobile playback.",
    stack: ["Streaming Platform", "API Proxy", "REST APIs", "Responsive UI"],
    github: "https://github.com/GouthamA15/vidbolt-stream",
    live: "https://vidbolt-stream.netlify.app/",
    featured: true,
  },
  {
    id: "kucet-cms",
    title: "KUCET College Management System",
    role: "Full Stack Developer",
    image: "/projects/kucet-cms.jpg",
    description:
      "A college management platform built to handle student operations, attendance tracking, academic workflows, faculty records, and administrative dashboards. Designed to reduce manual admin overhead across departments.",
    stack: ["Next.js", "TailwindCSS", "MySQL", "REST APIs"],
    github: "https://github.com/GouthamA15/KUCET_College_Management_System",
    live: "https://kucet-college-management-system-elaq.onrender.com/",
    featured: true,
  },
  {
    id: "campus-chatbot",
    title: "Interactive Campus Chatbot",
    role: "Backend Developer",
    image: "/projects/campus-chatbot.jpg",
    description:
      "An AI assistant for institutional queries, built on semantic retrieval over scraped university data. Uses RAG pipelines to return context-grounded answers about campus facilities, schedules, and academic policies.",
    stack: ["ChromaDB", "RAG Pipelines", "Web Scraping", "Embeddings"],
    github: "https://github.com/GouthamA15/campus-ai-agent",
    live: "",
    featured: true,
  },
  {
    id: "ecg-ml",
    title: "ECG Arrhythmia Analyzer",
    role: "ML Engineer & Full Stack Developer",
    image: "/projects/ecg-ml.jpg",
    description:
      "An end-to-end AI platform for classifying ECG images into four cardiac categories using CNN-based deep learning, with dedicated preprocessing, model evaluation, and FastAPI inference services.",
    stack: ["TensorFlow/Keras", "CNN", "LSTM", "FastAPI", "React", "Vite", "Scikit-learn"],
    github: "https://github.com/GouthamA15/ECG-ML",
    live: "https://ecg-ml.vercel.app/",
    featured: true
  },
  {
    id: "earlyrisk",
    title: "Earlyrisk.ai Medical Dashboard",
    role: "Full Stack Developer",
    image: "/projects/earlyrisk.jpg",
    description:
      "A healthcare analytics interface for real-time patient data operations and risk reporting. Handles secure patient workflows, risk scoring, and structured medical records management.",
    stack: ["Node.js", "FastAPI", "Supabase"],
    github: "https://github.com/GouthamA15/earlyrisk_ai",
    live: "",
    featured: false,
  }
];

export const skills = {
  Frontend: ["Next.js", "React", "TypeScript", "TailwindCSS", "HTML/CSS", "Figma"],
  Backend: ["Node.js", "FastAPI", "Python", "REST APIs", "GraphQL", "Express"],
  "AI & ML": ["RAG Pipelines", "ChromaDB", "Embeddings", "LangChain", "OpenAI API"],
  Databases: ["MySQL", "Supabase", "PostgreSQL", "MongoDB", "Redis"],
  "Dev Tools": ["Git", "Docker", "GitHub Actions", "Vercel", "Linux", "VS Code"],
};

export interface SpotifyTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
}

export const spotifyTracks: SpotifyTrack[] = [
  {
    id: "6FIaAGKucC6rgxpTGNLSBx",
    title: "Swagatham Krishna",
    artist: "Niranjana Ramanan",
    cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02592bca28d2623c60ed8ca2bc",
  },
  {
    id: "1zB4vmk8tFRmM9UULNzbLB",
    title: "Thunder",
    artist: "Imagine Dragons",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e025675e83f707f1d7271e5cf8a",
  },
  {
    id: "02BcXEH1zJYbXSabPtNlKf",
    title: "Lose My Mind (feat. Doja Cat) [From F1® The Movie]",
    artist: "Don Toliver, Doja Cat, F1 The Album",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02d4c0243b55cdf7394323e710",
  },
  {
    id: "5MsppdluFsCLJRDmTpybRj",
    title: 'Amaze Amaze Amaze (Fist My Bump) - from "Project Hail Mary"',
    artist: "Daniel Pemberton",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02386bb0988c7e5707d90f4f59",
  },
  {
    id: "2LlQb7Uoj1kKyGhlkBf9aC",
    title: "Thriller",
    artist: "Michael Jackson",
    cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0232a7d87248d1b75463483df5",
  },
];

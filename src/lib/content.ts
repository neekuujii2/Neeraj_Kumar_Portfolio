import { formatMonthYear, stripHtml, truncate } from "@/lib/utils";

export type Project = {
  name: string;
  title: string;
  repoUrl: string;
  demoUrl?: string | null;
  language: string;
  updatedAt: string;
  badges: string[];
  situation: string;
  task: string;
  action: string;
  result: string;
};

export type BlogPost = {
  title: string;
  link: string;
  publishedAt: string;
  image?: string;
  preview: string;
};

type GithubRepo = {
  name: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  updated_at: string;
  description: string | null;
};

const githubUsername = "neekuujii2";
const mediumFeedUrl = "https://medium.com/feed/@neerajkumar75260";

const yearsOfLearning = Math.max(1, new Date().getFullYear() - 2022);

export const profile = {
  name: "Neeraj Kumar",
  role: "AI + DevOps Engineer",
  location: "Haryana, India",
  email: "neerajkumar75260@gmail.com",
  phone: "+91 9891997538",
  heroTitle:
    "AI Engineer | DevOps Specialist | Building Intelligent Systems at Scale",
  heroSubtitle:
    "AI Agents, RAG Systems, and Scalable DevOps Infrastructure",
  experienceLabel: `${yearsOfLearning}+ years of focused learning and project delivery`,
  github: "https://github.com/neekuujii2",
  linkedin: "https://linkedin.com/in/neeraj-kumar-b12-datascienecist/",
  medium: "https://medium.com/@neerajkumar75260",
  kaggle: "https://www.kaggle.com/neerajkumar75260",
  gitlab: "https://gitlab.com/neerajkumar75260",
  resumeUrl: "mailto:neerajkumar75260@gmail.com?subject=Resume%20Request%20-%20Neeraj%20Kumar",
  avatarUrl: "https://github.com/neekuujii2.png",
  summary:
    "AI + DevOps Engineer specializing in building scalable, production-grade intelligent systems. Experienced in developing AI agents, RAG pipelines, and deploying them using modern DevOps practices. Strong background in machine learning, deep learning, and cloud-native infrastructure. Passionate about solving real-world problems using automation, data, and AI."
};

export const focusAreas = [
  "AI Agents",
  "LLM Systems",
  "DevOps Automation",
  "Scalable Architecture"
];

export const experience = {
  company: "ReachCure",
  role: "AI Analytics Intern",
  period: "June 2025 – September 2025",
  situation:
    "Healthcare datasets lacked structured insights for faster, evidence-backed decision-making.",
  task:
    "Develop AI-driven models and analytics workflows to turn noisy healthcare data into usable operational intelligence.",
  action: [
    "Built machine learning models for healthcare data analysis",
    "Applied feature engineering and preprocessing to improve accuracy",
    "Designed interactive dashboards for visualization",
    "Collaborated with cross-functional teams to deploy AI solutions"
  ],
  result: [
    "Improved model performance and data interpretation",
    "Enabled data-driven decisions in healthcare workflows",
    "Delivered deployable AI solutions used in real-world scenarios"
  ]
};

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  stream: "Computer Science Engineering",
  specialization: "Artificial Intelligence & Machine Learning"
};

export const skillGroups = [
  {
    title: "Programming",
    icon: "Code2",
    skills: ["Python", "SQL", "R"]
  },
  {
    title: "Machine Learning",
    icon: "BrainCircuit",
    skills: ["Regression", "Classification", "Clustering", "Model Evaluation"]
  },
  {
    title: "Deep Learning",
    icon: "Cpu",
    skills: ["TensorFlow", "PyTorch", "Neural Networks"]
  },
  {
    title: "NLP & LLMs",
    icon: "MessagesSquare",
    skills: ["TF-IDF", "Word Embeddings", "LangChain", "LangGraph"]
  },
  {
    title: "Data Analysis",
    icon: "BarChart3",
    skills: ["Pandas", "NumPy", "Matplotlib", "Power BI", "Excel"]
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: [ "Streamlit", "FastAPI"]
  },
  {
    title: "Databases",
    icon: "Database",
    skills: ["MySQL", "MongoDB", "Pinecone", "PostgreSQL"]
  },
  {
    title: "Cloud",
    icon: "Cloud",
    skills: ["AWS", "Azure"]
  },
  {
    title: "DevOps",
    icon: "Workflow",
    skills: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Ansible",
      "Terraform",
      "GitHub Actions",
      "GitLab CI/CD",
      "ArgoCD",
      "Prometheus",
      "Grafana",
      "Linux"
    ]
  }
];

export const radarSkills = [
  { subject: "AI Agents", score: 92 },
  { subject: "LLM Apps", score: 90 },
  { subject: "ML Systems", score: 86 },
  { subject: "DevOps", score: 84 },
  { subject: "Cloud", score: 78 },
  { subject: "Analytics", score: 82 }
];

export const achievements = [
  "Built publicly visible AI, ML, and analytics work across GitHub, Medium, Kaggle, and deployed demos.",
  "Published AI-focused writing including system design, recommendation systems, and productionized agent experiences.",
  "Earned certifications across LangGraph, Deep Learning, Artificial Intelligence, Data Science, JavaScript, SQL, and Big Data based on public LinkedIn profile details.",
  "Maintains a cross-disciplinary stack spanning LLMs, analytics, cloud, DevOps automation, and applied machine learning."
];

const curatedProjects: Record<
  string,
  Omit<Project, "repoUrl" | "demoUrl" | "language" | "updatedAt">
> = {
  "NextChapter.ai": {
    name: "NextChapter.ai",
    title: "NextChapter.ai",
    badges: ["Streamlit", "Gemini", "Multi-Agent Systems", "Python"],
    situation:
      "People recovering from breakups often lack affordable, always-available emotional support with real context awareness.",
    task:
      "Build a multi-agent AI product that could analyze conversations, support recovery, and deliver personalized guidance in a usable interface.",
    action:
      "Developed a Streamlit application powered by Gemini 2.0 Flash and multi-agent orchestration, including therapist, closure, routine planner, and direct-feedback agents plus screenshot-based conversation analysis.",
    result:
      "Shipped a live AI support experience that blends multimodal input, contextual reasoning, and structured emotional guidance into a deployable product."
  },
  "Human-Centric-Autonomous-Travel-Agent": {
    name: "Human-Centric-Autonomous-Travel-Agent",
    title: "Human-Centric Autonomous Travel Agent",
    badges: ["Python", "Agentic AI", "Planning", "Automation"],
    situation:
      "Travel planning is fragmented across research, scheduling, and personalization, making it hard to automate without losing user control.",
    task:
      "Design an autonomous travel assistant that balances automation with human-centric decision making.",
    action:
      "Created an agent-driven planning workflow in Python to structure destinations, preferences, and itinerary generation into a guided travel support system.",
    result:
      "Produced a reusable agent architecture that demonstrates practical autonomy, preference-aware planning, and product-ready orchestration patterns."
  },
  AI_Interview_Perparation_System: {
    name: "AI_Interview_Perparation_System",
    title: "AI Interview Preparation System",
    badges: ["Python", "LLMs", "Interview Prep", "Automation"],
    situation:
      "Candidates often prepare for interviews using static material that does not adapt to skill level or target roles.",
    task:
      "Build an AI-assisted preparation workflow that can personalize interview practice and feedback.",
    action:
      "Structured an interactive preparation system in Python focused on adaptive prompt flows, knowledge reinforcement, and candidate guidance.",
    result:
      "Created a practical AI learning tool that showcases conversational UX, personalized assistance, and extensible interview-prep logic."
  },
  "nl-dsl-strategy-engine": {
    name: "nl-dsl-strategy-engine",
    title: "Natural Language DSL Strategy Engine",
    badges: ["Python", "DSL", "Parsing", "Strategy Systems"],
    situation:
      "Converting natural-language intent into structured execution logic is a common bottleneck in intelligent automation systems.",
    task:
      "Prototype a strategy engine capable of translating higher-level intent into machine-usable rules.",
    action:
      "Implemented a Python-based natural-language-to-DSL workflow that formalizes user input into clearer execution strategies and structured logic.",
    result:
      "Demonstrated a strong systems-thinking approach for bridging human instructions and programmable automation pipelines."
  },
  football_analysis_computer_vision: {
    name: "football_analysis_computer_vision",
    title: "Football Analysis with Computer Vision",
    badges: ["Computer Vision", "Python", "Sports Analytics", "OpenCV"],
    situation:
      "Sports footage contains rich tactical signals, but extracting them manually is time-intensive and difficult to scale.",
    task:
      "Build a vision-driven workflow for extracting player and gameplay insights from football footage.",
    action:
      "Developed a computer-vision analysis pipeline to process match visuals and surface structured observations for downstream analytics.",
    result:
      "Turned raw visual data into analyzable signals, showing capability in video understanding, pipeline design, and applied AI."
  },
  Quora_Duplicate_question_pair: {
    name: "Quora_Duplicate_question_pair",
    title: "Quora Duplicate Question Pair Detection",
    badges: ["NLP", "Deep Learning", "Classification", "Feature Engineering"],
    situation:
      "Duplicate questions reduce search quality and increase moderation overhead on knowledge platforms.",
    task:
      "Build a reliable NLP workflow for identifying semantically similar question pairs.",
    action:
      "Applied preprocessing, feature engineering, classical ML, and deep learning approaches including CNN, LSTM, and BiLSTM style techniques to classify duplicate questions.",
    result:
      "Improved semantic matching capability and demonstrated a full NLP experimentation pipeline from data preparation to model evaluation."
  }
};

const fallbackBlogs: BlogPost[] = [
  {
    title:
      "Turning the Page on Heartbreak: How NextChapter.ai is Revolutionizing Breakup Recovery with AI",
    link:
      "https://medium.com/@neerajkumar75260/turning-the-page-on-heartbreak-how-nextchapter-ai-is-revolutionizing-breakup-recovery-with-ai-c79ea438d325",
    publishedAt: "Jul 2025",
    preview:
      "A breakdown of a multi-agent emotional support system using Streamlit, Gemini, image understanding, and contextual AI workflows."
  },
  {
    title: "The Indian Startup Ecosystem (An In-Depth Analysis)",
    link:
      "https://medium.com/@neerajkumar75260/the-indian-startup-ecosystem-an-in-depth-analysis-e7f408b14d6b",
    publishedAt: "Nov 2024",
    preview:
      "An end-to-end data analysis story focused on funding trends, investor behavior, and startup market patterns in India."
  },
  {
    title:
      "The Ultimate Recommended System Guide: Boosting Performance and User Experience",
    link:
      "https://medium.com/@neerajkumar75260/the-ultimate-recommended-system-guide-boosting-performance-and-user-experience-cfdfc5e8bd5a",
    publishedAt: "Nov 2024",
    preview:
      "A practical article on recommendation systems, algorithm choices, evaluation, and user experience impact."
  }
];

const fallbackProjects = Object.values(curatedProjects).map((project, index) => ({
  ...project,
  repoUrl: `${profile.github}/${project.name}`,
  demoUrl: index === 0 ? "https://nextchapterai.streamlit.app/" : null,
  language: project.badges[0],
  updatedAt: "Recently updated"
}));

async function fetchGithubRepos(): Promise<GithubRepo[]> {
  const response = await fetch(
    `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "neeraj-portfolio"
      },
      next: { revalidate: 3600 }
    }
  );

  if (!response.ok) {
    throw new Error("Unable to fetch GitHub repositories.");
  }

  return response.json();
}

async function fetchMediumFeed() {
  const response = await fetch(mediumFeedUrl, {
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch Medium feed.");
  }

  return response.text();
}

function parseMediumPosts(feed: string): BlogPost[] {
  const itemMatches = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 5);

  return itemMatches.map((match) => {
    const item = match[1];
    const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/)?.[1] ?? "";
    const link = item.match(/<link>(.*?)<\/link>/)?.[1] ?? "";
    const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] ?? "";
    const content = item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/)?.[1] ?? "";
    const imageMatches = [...content.matchAll(/<img[^>]+src="(.*?)"/g)].map(
      (imageMatch) => imageMatch[1]
    );
    const image = imageMatches.find(
      (candidate) =>
        !candidate.includes("/_/stat?") &&
        !candidate.includes("pixel") &&
        (candidate.includes("cdn-images-1.medium.com") ||
          candidate.includes("miro.medium.com"))
    );
    const preview = truncate(stripHtml(content), 160);

    return {
      title,
      link,
      publishedAt: formatMonthYear(pubDate),
      image,
      preview
    };
  });
}

export async function getProjects(): Promise<Project[]> {
  try {
    const repos = await fetchGithubRepos();

    return repos
      .filter((repo) => repo.name in curatedProjects)
      .sort(
        (left, right) =>
          new Date(right.updated_at).getTime() - new Date(left.updated_at).getTime()
      )
      .slice(0, 6)
      .map((repo) => {
        const enriched = curatedProjects[repo.name];
        return {
          ...enriched,
          repoUrl: repo.html_url,
          demoUrl: repo.homepage,
          language: repo.language ?? "Project",
          updatedAt: formatMonthYear(repo.updated_at)
        };
      });
  } catch {
    return fallbackProjects;
  }
}

export async function getBlogs(): Promise<BlogPost[]> {
  try {
    const feed = await fetchMediumFeed();
    return parseMediumPosts(feed);
  } catch {
    return fallbackBlogs;
  }
}

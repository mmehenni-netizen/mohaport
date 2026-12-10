// order = keycap layout, 6 per row (24 skills = 6x4)
export enum SkillNames {
  FLUTTER = "flutter",
  DART = "dart",
  FIREBASE = "firebase",
  PYTHON = "python",
  JAVA = "java",
  SQL = "sql",
  PYTORCH = "pytorch",
  TENSORFLOW = "tensorflow",
  SCIKITLEARN = "scikitlearn",
  NUMPY = "numpy",
  PANDAS = "pandas",
  OPENCV = "opencv",
  ML = "ml",
  DL = "dl",
  LLMS = "llms",
  RAG = "rag",
  AI_AGENTS = "aiagents",
  LINUX = "linux",
  GIT = "git",
  GITHUB = "github",
  VSCODE = "vscode",
  ANDROID_STUDIO = "androidstudio",
  POSTMAN = "postman",
  FIGMA = "figma",
  // Legacy Experience compatibility keys (non-enumerable on SKILLS until Stage 3)
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  DOCKER = "docker",
  CLOUDFLARE = "cloudflare",
  GCP = "gcp",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
const _SKILLS = {
  [SkillNames.FLUTTER]: {
    id: 1,
    name: "flutter",
    label: "Flutter",
    shortDescription: "Mobile Development",
    color: "#02569B",
    icon: "/assets/keyboard/logos/flutter.svg",
    keyboardIcon: "/assets/keyboard/logos/flutter.svg",
    keyboardColor: "#027dfd",
  },
  [SkillNames.DART]: {
    id: 2,
    name: "dart",
    label: "Dart",
    shortDescription: "Mobile Development",
    color: "#0175C2",
    icon: "/assets/keyboard/logos/dart.svg",
    keyboardIcon: "/assets/keyboard/logos/dart.svg",
    keyboardColor: "#00b4d8",
  },
  [SkillNames.FIREBASE]: {
    id: 3,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Mobile Development",
    color: "#FFCA28",
    icon: "/assets/keyboard/logos/firebase.svg",
    keyboardIcon: "/assets/keyboard/logos/firebase.svg",
    keyboardColor: "#ff9100",
  },
  [SkillNames.PYTHON]: {
    id: 4,
    name: "python",
    label: "Python",
    shortDescription: "Programming",
    color: "#3776AB",
    icon: "/assets/keyboard/logos/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#306998",
  },
  [SkillNames.JAVA]: {
    id: 5,
    name: "java",
    label: "Java",
    shortDescription: "Programming",
    color: "#EA2D2E",
    icon: "/assets/keyboard/logos/java.svg",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    keyboardColor: "#d9534f",
  },
  [SkillNames.SQL]: {
    id: 6,
    name: "sql",
    label: "SQL",
    shortDescription: "Programming",
    color: "#336791",
    icon: "/assets/keyboard/logos/sql.svg",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.PYTORCH]: {
    id: 7,
    name: "pytorch",
    label: "PyTorch",
    shortDescription: "Deep Learning Frameworks",
    color: "#EE4C2C",
    icon: "/assets/keyboard/logos/pytorch.svg",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    keyboardColor: "#ee4c2c",
  },
  [SkillNames.TENSORFLOW]: {
    id: 8,
    name: "tensorflow",
    label: "TensorFlow",
    shortDescription: "Deep Learning Frameworks",
    color: "#FF6F00",
    icon: "/assets/keyboard/logos/tensorflow.svg",
    keyboardIcon: "/assets/keyboard/logos/tensorflow.svg",
    keyboardColor: "#ff6f00",
  },
  [SkillNames.SCIKITLEARN]: {
    id: 9,
    name: "scikitlearn",
    label: "Scikit-learn",
    shortDescription: "Data Science",
    color: "#F7931E",
    icon: "/assets/keyboard/logos/scikitlearn.svg",
    keyboardIcon: "/assets/keyboard/logos/scikitlearn.svg",
    keyboardColor: "#e8851a",
  },
  [SkillNames.NUMPY]: {
    id: 10,
    name: "numpy",
    label: "NumPy",
    shortDescription: "Data Science",
    color: "#4DABCF",
    icon: "/assets/keyboard/logos/numpy.svg",
    keyboardIcon: "/assets/keyboard/logos/numpy.svg",
    keyboardColor: "#2e7ea6",
  },
  [SkillNames.PANDAS]: {
    id: 11,
    name: "pandas",
    label: "Pandas",
    shortDescription: "Data Science",
    color: "#150458",
    icon: "/assets/keyboard/logos/pandas.svg",
    keyboardIcon: "/assets/keyboard/logos/pandas.svg",
    keyboardColor: "#2b245c",
  },
  [SkillNames.OPENCV]: {
    id: 12,
    name: "opencv",
    label: "OpenCV",
    shortDescription: "Data Science",
    color: "#5C3EE8",
    icon: "/assets/keyboard/logos/opencv.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#4f36c9",
  },
  [SkillNames.ML]: {
    id: 13,
    name: "ml",
    label: "Machine Learning",
    shortDescription: "Artificial Intelligence",
    color: "#10B981",
    icon: "/assets/keyboard/logos/ml.svg",
    keyboardIcon: "/assets/keyboard/logos/ml.svg",
    keyboardColor: "#0e9f6e",
  },
  [SkillNames.DL]: {
    id: 14,
    name: "dl",
    label: "Deep Learning",
    shortDescription: "Artificial Intelligence",
    color: "#6366F1",
    icon: "/assets/keyboard/logos/dl.svg",
    keyboardIcon: "/assets/keyboard/logos/dl.svg",
    keyboardColor: "#4f46e5",
  },
  [SkillNames.LLMS]: {
    id: 15,
    name: "llms",
    label: "LLMs",
    shortDescription: "Currently Studying · GenAI",
    color: "#8B5CF6",
    icon: "/assets/keyboard/logos/llms.svg",
    keyboardIcon: "/assets/keyboard/logos/llms.svg",
    keyboardColor: "#7c3aed",
  },
  [SkillNames.RAG]: {
    id: 16,
    name: "rag",
    label: "RAG",
    shortDescription: "Currently Studying · GenAI",
    color: "#06B6D4",
    icon: "/assets/keyboard/logos/rag.svg",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    keyboardColor: "#0891b2",
  },
  [SkillNames.AI_AGENTS]: {
    id: 17,
    name: "aiagents",
    label: "AI Agents",
    shortDescription: "Currently Studying · GenAI",
    color: "#EC4899",
    icon: "/assets/keyboard/logos/aiagents.svg",
    keyboardIcon: "/assets/keyboard/logos/aiagents.svg",
    keyboardColor: "#db2777",
  },
  [SkillNames.LINUX]: {
    id: 18,
    name: "linux",
    label: "Linux",
    shortDescription: "Operating Systems",
    color: "#fff",
    icon: "/assets/keyboard/logos/linux.svg",
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.GIT]: {
    id: 19,
    name: "git",
    label: "Git",
    shortDescription: "Version Control",
    color: "#f1502f",
    icon: "/assets/keyboard/logos/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 20,
    name: "github",
    label: "GitHub",
    shortDescription: "Version Control",
    color: "#ffffff",
    icon: "/assets/keyboard/logos/github.svg",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#24292f",
  },
  [SkillNames.VSCODE]: {
    id: 21,
    name: "vscode",
    label: "VS Code",
    shortDescription: "Developer Tools",
    color: "#007ACC",
    icon: "/assets/keyboard/logos/vscode.svg",
    keyboardIcon: "/assets/keyboard/logos/vscode.svg",
    keyboardColor: "#007acc",
  },
  [SkillNames.ANDROID_STUDIO]: {
    id: 22,
    name: "androidstudio",
    label: "Android Studio",
    shortDescription: "Developer Tools",
    color: "#3DDC84",
    icon: "/assets/keyboard/logos/androidstudio.svg",
    keyboardIcon: "/assets/keyboard/logos/androidstudio.svg",
    keyboardColor: "#2ca360",
  },
  [SkillNames.POSTMAN]: {
    id: 23,
    name: "postman",
    label: "Postman",
    shortDescription: "Developer Tools",
    color: "#FF6C37",
    icon: "/assets/keyboard/logos/postman.svg",
    keyboardIcon: "/assets/keyboard/logos/postman.svg",
    keyboardColor: "#ff6c37",
  },
  [SkillNames.FIGMA]: {
    id: 24,
    name: "figma",
    label: "Figma",
    shortDescription: "Developer Tools",
    color: "#A259FF",
    icon: "/assets/keyboard/logos/figma.svg",
    keyboardIcon: "/assets/keyboard/logos/figma.svg",
    keyboardColor: "#9333ea",
  },
} as Record<SkillNames, Skill>;

const LEGACY_EXPERIENCE_SKILLS: [SkillNames, Skill][] = [
  [SkillNames.TS, { id: 101, name: "ts", label: "TypeScript", shortDescription: "Programming", color: "#007acc", icon: "/assets/keyboard/logos/ts.svg" }],
  [SkillNames.REACT, { id: 102, name: "react", label: "React", shortDescription: "Frontend", color: "#61dafb", icon: "/assets/keyboard/logos/react.svg" }],
  [SkillNames.NEXTJS, { id: 103, name: "nextjs", label: "Next.js", shortDescription: "Frontend", color: "#fff", icon: "/assets/keyboard/logos/nextjs.svg" }],
  [SkillNames.TAILWIND, { id: 104, name: "tailwind", label: "Tailwind", shortDescription: "Frontend", color: "#38bdf8", icon: "/assets/keyboard/logos/tailwind.svg" }],
  [SkillNames.NODEJS, { id: 105, name: "nodejs", label: "Node.js", shortDescription: "Backend", color: "#6cc24a", icon: "/assets/keyboard/logos/nodejs.svg" }],
  [SkillNames.POSTGRES, { id: 106, name: "postgres", label: "PostgreSQL", shortDescription: "Database", color: "#336791", icon: "/assets/keyboard/logos/postgres.svg" }],
  [SkillNames.MONGODB, { id: 107, name: "mongodb", label: "MongoDB", shortDescription: "Database", color: "#336791", icon: "/assets/keyboard/logos/mongodb.svg" }],
  [SkillNames.DOCKER, { id: 108, name: "docker", label: "Docker", shortDescription: "DevOps", color: "#2496ed", icon: "/assets/keyboard/logos/docker.svg" }],
  [SkillNames.CLOUDFLARE, { id: 109, name: "cloudflare", label: "Cloudflare", shortDescription: "Cloud", color: "#f38020", icon: "/assets/keyboard/logos/cloudflare.svg" }],
  [SkillNames.GCP, { id: 110, name: "gcp", label: "Google Cloud", shortDescription: "Cloud", color: "#4285f4", icon: "/assets/keyboard/logos/gcp.svg" }],
];

for (const [key, value] of LEGACY_EXPERIENCE_SKILLS) {
  Object.defineProperty(_SKILLS, key, {
    value,
    enumerable: false,
    configurable: true,
  });
}

export const SKILLS: Record<SkillNames, Skill> = _SKILLS;

export const ABOUT = {
  name: "Mohamed Mehenni",
  title: "Mobile Developer",
  photo: "/assets/mohamed-mehenni.jpg.jpg",
  bio: "Mobile Developer and Computer Science student from Algeria. I build mobile applications using Flutter and Dart. I have knowledge of Machine Learning and Deep Learning, and I am currently expanding my expertise by studying Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and AI Agents.",
};

export type Education = {
  id: number;
  institution: string;
  field: string;
  level: string;
  period: string;
};

export const EDUCATION: Education[] = [
  {
    id: 1,
    institution:
      "Ecole Supérieure en Informatique de Sidi Bel Abbès (ESI-SBA)",
    field: "Computer Science",
    level: "Third-year student",
    period: "2024 – Present",
  },
];

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [],
    title: "Elbess",
    company: "Academic project · 2CP university project",
    description: [
      "Development of a platform consisting of a customer application and a seller application.",
    ],
    skills: [],
  },
  {
    id: 2,
    periods: [],
    title: "CompanyPOS",
    company: "Freelance project",
    description: [
      "Development of a Point of Sale and business management application.",
    ],
    skills: [],
  },
  {
    id: 3,
    periods: [],
    title: "Kodikos",
    company: "Hackathon participation · 2026",
    description: [],
    skills: [],
  },
  {
    id: 4,
    periods: [],
    title: "Innobyte",
    company: "Hackathon participation · 2026",
    description: [],
    skills: [],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};

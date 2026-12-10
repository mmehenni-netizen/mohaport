const config = {
  title: "Mohamed Mehenni | Mobile Developer",
  description: {
    long: "Mohamed Mehenni is a Mobile App Developer and Computer Science student from Algeria who builds mobile applications using Flutter and Dart. He has knowledge of Machine Learning and Deep Learning, and is currently expanding his expertise by studying Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and AI Agents.",
    short:
      "Mobile Developer and Computer Science student with knowledge of Machine Learning and Deep Learning, currently studying LLMs, RAG, and AI Agents.",
  },
  keywords: [
    "Mohamed Mehenni",
    "portfolio",
    "Mobile Developer",
    "Flutter",
    "Dart",
    "AI",
    "Machine Learning",
    "Deep Learning",
    "LLMs",
    "RAG",
    "AI Agents",
    "Cephalo AI",
    "CyberLens",
    "Elbess",
    "Digital Menu System",
    "CompanyPOS",
    "Shariki",
  ],
  author: "Mohamed Mehenni",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Building mobile experiences and exploring intelligent systems.",
  email: "mehennimohamed095@gmail.com",
  site: "http://localhost:3000",

  // for github stars button (hidden until repository is provided)
  githubUsername: "mmehenni-netizen",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/mohamed-mehenni-613621328/",
    instagram: "",
    facebook: "",
    github: "https://github.com/mmehenni-netizen",
  },
};
export { config };

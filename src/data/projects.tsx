import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects";

const ProjectsLinks = ({
  live,
  repo,
  repositories = repo && repo !== "#" ? [{ label: "GitHub", url: repo }] : [],
}: {
  live?: string;
  repo?: string;
  repositories?: { label: string; url: string; private?: boolean }[];
}) => {
  if ((!live || live === "#") && repositories.length === 0) return null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repositories.map((repository) => (
        <Link
          key={repository.url}
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repository.url}
        >
          <Button variant={"default"} size={"sm"}>
            {repository.private ? `${repository.label} · Private Repository` : repository.label}
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      ))}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  repositories?: { label: string; url: string; private?: boolean }[];
  live: string;
};

const projects: Project[] = [
  {
    id: "cephalo-ai",
    category: "AI & Healthcare",
    title: "Cephalo AI",
    src: `${BASE_PATH}/1. Cephalo AI.png`,
    screenshots: [`${BASE_PATH}/1. Cephalo AI.png`],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [{ label: "View source", url: "https://github.com/mmehenni-netizen/cephalo" }],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            AI-powered orthodontic analysis software for lateral cephalometric
            radiographs and landmark detection.
          </TypographyP>
          <TypographyP className="font-mono">
            Developed for the Kodikos Hackathon to assist orthodontic analysis
            on lateral cephalometric radiographs through automated landmark
            detection.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />
          <SlideShow images={[`${BASE_PATH}/1. Cephalo AI.png`]} />
        </div>
      );
    },
  },
  {
    id: "cyberlens",
    category: "Mobile Cybersecurity",
    title: "CyberLens",
    src: `${BASE_PATH}/2. CyberLens.jpg`,
    screenshots: [
      `${BASE_PATH}/2. CyberLens.jpg`,
      `${BASE_PATH}/2. CyberLens1.jpg`,
      `${BASE_PATH}/2. CyberLens2.jpg`,
    ],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [{ label: "View source", url: "https://github.com/mmehenni-netizen/SecurityAppHackathon" }],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A mobile-first cybersecurity platform that makes security
            information easier to understand for non-technical users.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />
          <SlideShow
            images={[
              `${BASE_PATH}/2. CyberLens.jpg`,
              `${BASE_PATH}/2. CyberLens1.jpg`,
              `${BASE_PATH}/2. CyberLens2.jpg`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "elbess",
    category: "Fashion Marketplace",
    title: "Elbess",
    src: `${BASE_PATH}/3. Elbess.png`,
    screenshots: [
      `${BASE_PATH}/3. Elbess.png`,
      `${BASE_PATH}/3. Elbess1.png`,
      `${BASE_PATH}/3. Elbess2.png`,
    ],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [
      { label: "Elbess Project", url: "https://github.com/mmehenni-netizen/ElbessProject" },
      { label: "Elbess Store", url: "https://github.com/mmehenni-netizen/ElbessStore" },
    ],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A local fashion marketplace platform consisting of two separate
            applications.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />

          <TypographyH3 className="my-4 mt-8">
            Customer Application
          </TypographyH3>
          <p className="font-mono mb-4">
            Discover and shop from local clothing stores.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Seller Application
          </TypographyH3>
          <p className="font-mono mb-6">
            Manage stores and products.
          </p>

          <SlideShow
            images={[
              `${BASE_PATH}/3. Elbess.png`,
              `${BASE_PATH}/3. Elbess1.png`,
              `${BASE_PATH}/3. Elbess2.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "digital-menu-system",
    category: "Restaurant Software",
    title: "Digital Menu System",
    src: `${BASE_PATH}/4. Digital Menu System.jpg`,
    screenshots: [`${BASE_PATH}/4. Digital Menu System.jpg`],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [
      { label: "Desktop App", url: "https://github.com/mmehenni-netizen/menudesktopapp" },
      { label: "Tablet App", url: "https://github.com/mmehenni-netizen/menudigitalTabletApp" },
    ],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A digital restaurant menu solution that modernizes menu access and
            management.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />
          <SlideShow images={[`${BASE_PATH}/4. Digital Menu System.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "company-pos",
    category: "POS & Business",
    title: "CompanyPOS",
    src: `${BASE_PATH}/5. CompanyPOS.jpg`,
    screenshots: [`${BASE_PATH}/5. CompanyPOS.jpg`],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [{ label: "View source", url: "https://github.com/mmehenni-netizen/Gestion-du-stoke" }],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A Point of Sale and business management solution.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />
          <SlideShow images={[`${BASE_PATH}/5. CompanyPOS.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "shariki",
    category: "Startup & Investor Platform",
    title: "Shariki",
    src: `${BASE_PATH}/6. Shariki.jpg`,
    screenshots: [
      `${BASE_PATH}/6. Shariki.jpg`,
      `${BASE_PATH}/6. Shariki1.jpg`,
      `${BASE_PATH}/6. Shariki2.jpg`,
    ],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "#",
    repositories: [{ label: "View source", url: "https://github.com/mmehenni-netizen/SharikiApp1" }],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A platform that helps startups find potential investors.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} repositories={this.repositories} />
          <SlideShow
            images={[
              `${BASE_PATH}/6. Shariki.jpg`,
              `${BASE_PATH}/6. Shariki1.jpg`,
              `${BASE_PATH}/6. Shariki2.jpg`,
            ]}
          />
        </div>
      );
    },
  },
];

export default projects;

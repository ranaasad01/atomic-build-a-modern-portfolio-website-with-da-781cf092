export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    color: "from-indigo-500 to-violet-500",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "GraphQL", level: 80 },
      { name: "React Native", level: 75 },
    ],
  },
  {
    title: "Backend",
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "Redis", level: 80 },
      { name: "Prisma / Drizzle", level: 85 },
      { name: "REST & GraphQL APIs", level: 88 },
      { name: "Docker", level: 75 },
    ],
  },
  {
    title: "Tools & Cloud",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Git & GitHub", level: 95 },
      { name: "Vercel / AWS", level: 82 },
      { name: "CI/CD Pipelines", level: 78 },
      { name: "Figma", level: 72 },
      { name: "Testing (Jest/Vitest)", level: 80 },
      { name: "Linux / Shell", level: 75 },
    ],
  },
];

export const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Redis", "Tailwind CSS", "Prisma", "GraphQL", "Docker",
  "AWS", "Vercel", "Figma", "Git",
];

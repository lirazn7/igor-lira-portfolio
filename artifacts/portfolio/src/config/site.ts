import type { TechLogoId } from "@/components/ui/tech-logos";

export type TechItem = {
  name: string;
  logo?: TechLogoId;
};

export const siteLinks = {
  github: "https://github.com/lirazn7",
  linkedin: "https://www.linkedin.com/in/igorrliraa/",
  email: "mailto:nathanlira15@gmail.com",
  contactEmail: "nathanlira15@gmail.com",
};

export const siteConfig = {
  name: "Igor Lira",
  developer: {
    location: "São Paulo - Zona Sul",
    available: true,
  },
  mainNav: [
    { key: "about" as const, href: "#about" },
    { key: "experience" as const, href: "#experience" },
    { key: "projects" as const, href: "#projects" },
    { key: "skills" as const, href: "#skills" },
    { key: "contact" as const, href: "#contact" },
  ],
  links: siteLinks,
  techStack: [
    { name: "Java", logo: "java" },
    { name: "Spring", logo: "spring" },
    { name: "Node.js", logo: "nodejs" },
    { name: "TypeScript", logo: "typescript" },
    { name: "JavaScript", logo: "javascript" },
    { name: "React & RN Web", logo: "react" },
    { name: "Next.js", logo: "nextjs" },
    { name: "Socket.IO", logo: "socketio" },
    { name: "Turso / SQLite", logo: "sqlite" },
    { name: "Supabase", logo: "supabase" },
    { name: "Firebase", logo: "firebase" },
    { name: "Python", logo: "python" },
    { name: "Tailwind CSS", logo: "tailwindcss" },
    { name: "AWS", logo: "aws" },
    { name: "HTML5", logo: "html" },
    { name: "CSS3", logo: "css" },
    { name: "Git", logo: "git" },
  ] as TechItem[],
};

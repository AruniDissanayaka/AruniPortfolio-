
export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  video?: string;
  context?: string;
}

export const projects: Project[] = [
  {
    id: "searchplace",
    name: "SearchPlace",
    featured: true,
    video: "/videos/searchplace-preview.mp4",
    image: "/images/searchplace-preview.png",
    number: "01",
    category: "Full-stack Development",
    description:
      "A digital platform built with modern web technologies, focusing on functionality, usability and a polished user experience.",
    context: "Developed during employment at Amez Cloud",
    technologies: ["React", "Next.js", "Supabase", "TypeScript"],
    liveUrl: "https://www.searchplacesl.com/",

  },
  {
    id: "manutours",
    name: "ManuTours",
    featured: true,
    video: "/videos/manutours-preview.mp4",
    image: "/images/manutours-preview.png",
    number: "02",
    category: "Fintech / UI Engineering",
    description:
      "A Sri lankan tour agency website built with a focus on user experience, responsive design and modern web development practices.",
    context: "Developed during employment at Amez Cloud",
    technologies: ["React", "Next.js", "Supabase"],
    liveUrl: "https://www.manutourslk.com/",

  },

];

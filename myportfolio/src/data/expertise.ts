export type ExpertiseItem = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  colour: "orange" | "purple" | "pink";
  icon: "business" | "developer" | "design";
  introduction: string;
  background: string;
  strengths: string[];
};

export const expertise: ExpertiseItem[] = [
  {
    id: "business",
    number: "01",
    title: "BUSINESS",
    subtitle: "Business expertise & strategy",
    colour: "orange",
    icon: "business",
    introduction:
      "I bring a business-focused perspective to technology and digital work. My background in Business Management, with a specialisation in Industrial Management, has helped me understand how organisations operate and how thoughtful decisions can improve the way they work.",
    background:
      "I hold a Bachelor of Science (Honours) in Business Management from NSBM Green University. My academic background, combined with professional experience in digital product environments, has given me an interest in connecting business needs with practical digital solutions.",
    strengths: [
      "Business management",
      "Industrial management",
      "Business analysis",
      "Product thinking",
      "Understanding business needs",
      "Digital business solutions",
    ],
  },
  {
    id: "developer",
    number: "02",
    title: "DEVELOPER",
    subtitle: "Software engineering & development",
    colour: "purple",
    icon: "developer",
    introduction:
      "I enjoy turning ideas and requirements into working digital products. My development experience spans frontend and full-stack web development, where I have worked with modern frameworks, databases and tools to build practical web applications.",
    background:
      "Through my work at Amez Cloud, I have contributed to digital products including Amez Hub, Amez Wallet, Amez Organic and Amez Prime. I am also pursuing a Master of Information Technology specialising in Applied Artificial Intelligence at the University of Adelaide.",
    strengths: [
      "React and Next.js",
      "TypeScript and JavaScript",
      "HTML and CSS",
      "Tailwind CSS and SCSS",
      "Supabase and PostgreSQL",
      "Full-stack application development",
    ],
  },
  {
    id: "designer",
    number: "03",
    title: "DESIGNER",
    subtitle: "UI/UX, branding & digital marketing",
    colour: "pink",
    icon: "design",
    introduction:
      "I combine visual creativity with an understanding of how people interact with digital products. My experience includes designing interfaces, creating visual content and managing digital communication across social platforms.",
    background:
      "At Amez Cloud, I have worked across graphic design, UI/UX design and social media management with direct contact with the clients. I have also benn in an export marketing intern position at piramal glass. Moving between these areas has helped me understand both the visual side of a brand and the experience people have when they interact with it.",
    strengths: [
      "UI/UX design",
      "Wireframing and prototyping",
      "Graphic design",
      "Brand identity and visual communication",
      "Social media management",
      "Digital marketing content",
    ],
  },
];
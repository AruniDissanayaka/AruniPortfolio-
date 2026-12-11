
"use client";

import { motion } from "motion/react";

const skillGroups = [
  {
    category: "FRONTEND DEVELOPMENT",
    skills: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    category: "STYLING & DESIGN",
    skills: ["Tailwind CSS", "SCSS", "Bootstrap", "Figma","Adobe Photoshop", "Canva"],
  },
  {
    category: "BACKEND & DATABASE",
    skills: ["Supabase", "PostgreSQL", "REST APIs", "SQL"],
  },
  {
    category: "DEVELOPMENT TOOLS",
    skills: ["Git", "GitHub", "VS Code", "Vercel"],
  },
  {
    category: "Business & Productivity",
    skills: ["Microsoft Office","Meta Business Suite", "Slack", "Trello"],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <p className="eyebrow">MY TOOLKIT</p>

      <h2>
        Technologies I work with<span>.</span>
      </h2>

      <div className="skills-groups">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            className="skill-group"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <p className="skill-category">
              {group.category}
            </p>

            <div className="skills-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

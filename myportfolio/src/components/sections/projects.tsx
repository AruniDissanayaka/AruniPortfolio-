
"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/projects";

type Project = (typeof projects)[number] & {
  video?: string;
};

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const playPreview = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => {
      // The still image remains visible if playback is unavailable.
    });
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;
  };

  return (
    <motion.a
      href={project.liveUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
      aria-label={`Visit ${project.name} website`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      onMouseEnter={playPreview}
      onMouseLeave={stopPreview}
      onFocus={playPreview}
      onBlur={stopPreview}
    >
      <div className="project-preview">
        {project.image && (
          <Image
            src={project.image}
            alt={`${project.name} website preview`}
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
            className="project-image"
          />
        )}

        {project.video && (
          <video
            suppressHydrationWarning
            ref={videoRef}
            className="project-preview-video"
            src={project.video}
            muted
            playsInline
            preload="metadata"
            loop
            tabIndex={-1}
            aria-hidden="true"
          />
        )}

        {/* <span className="project-number">{project.number}</span>

        <span className="project-play-indicator">
          <Play size={16} fill="currentColor" />
          <span>HOVER TO EXPLORE</span>
        </span>

        <span className="project-link" aria-hidden="true">
          <ArrowUpRight size={24} />
        </span> */}
      </div>

      <p className="eyebrow">{project.category}</p>

      <h3>{project.name}</h3>

      <p className="project-description">
        {project.description}        
      </p>

      <p className= "project-description">
        {project.context}
      </p>

      <div className="project-technologies">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) =>
      project.featured &&
      ["searchplace", "manutours"].includes(project.id.toLowerCase())
  ) as Project[];

  return (
    <section className="work-section" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SELECTED PROJECTS</p>
          <h2>
            Websites I've built<span>.</span>
          </h2>
        </div>

        <span>2024 — 2026</span>
      </div>

      <div className="project-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

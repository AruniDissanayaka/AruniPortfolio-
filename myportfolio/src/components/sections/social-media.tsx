
"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import { socialMediaProjects } from "@/data/social-media";

export default function SocialMedia() {
  return (
    <section className="social-section" id="social-media">
      <div className="social-section-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BEYOND DEVELOPMENT</p>
            <h2>
              Social media
              <br />
              <span>in motion.</span>
            </h2>
          </div>

          <p className="social-intro">
            Creating and managing digital content, building online
            presence and bringing brands closer to their audiences.
          </p>
        </div>

        <div className="social-project-grid">
          {socialMediaProjects.map((project, index) => (
            <SocialMediaCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialMediaCard({
  project,
  index,
}: {
  project: (typeof socialMediaProjects)[number];
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const playPreview = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;
  };

  return (
    <motion.a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="social-project-card"
      aria-label={`Visit ${project.name} Facebook page`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -7 }}
      onMouseEnter={playPreview}
      onMouseLeave={stopPreview}
      onFocus={playPreview}
      onBlur={stopPreview}
    >
      <div className="social-preview">
        <Image
          src={project.image}
          alt={`${project.name} social media preview`}
          fill
          sizes="(max-width: 768px) 90vw, 45vw"
          className="social-cover"
        />

        <video
        suppressHydrationWarning
          ref={videoRef}
          className="social-preview-video"
          src={project.video}
          muted
          playsInline
          preload="metadata"
          loop
          tabIndex={-1}
          aria-hidden="true"
        />

        <span className="social-number">{project.number}</span>

        <span className="social-play-indicator">
          <Play size={15} fill="currentColor" />
          HOVER TO EXPLORE
        </span>

        <span className="social-open-icon">
          <ArrowUpRight size={23} />
        </span>
      </div>

      <div className="social-card-content">
        <p className="eyebrow">{project.category}</p>

        <div className="social-card-title">
          <h3>{project.name}</h3>
          <span>{project.platform}</span>
        </div>

        <p className="social-description">
          {project.description}
        </p>

        <div className="social-responsibilities">
          {project.responsibilities.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

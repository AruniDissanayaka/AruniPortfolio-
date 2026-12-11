
"use client";

import { motion } from "motion/react";

export default function Bio() {
  return (
    <section className="intro-section" id="bio">
      

      <motion.h2
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
       <p className="eyebrow">A LITTLE ABOUT ME</p>
      </motion.h2>

      <p className="section-description">
        I'm a multidisciplinary professional with a background in Business Management and a growing focus on technology and Applied Artificial Intelligence.

My journey has taken me across business, design and software development, giving me the opportunity to approach problems from different perspectives. From understanding business needs and designing user experiences to developing digital products, I enjoy bringing ideas to life through a combination of creativity, logic and practical thinking.

Currently pursuing a Master's in Information Technology (Applied AI) at the University of Adelaide, I'm continuing to expand my technical knowledge and explore how emerging technologies can create meaningful solutions.

I believe the best work happens when business understanding, technology and creativity come together.
      </p>
    </section>
  );
}

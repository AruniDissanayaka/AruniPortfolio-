
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, BrainCircuit, Workflow, Sparkles } from "lucide-react";
import AIAvatar from "./ai-avatar";
import HeroScene from "../hero/hero-scene";

const focusAreas = [
  {
    number: "01",
    title: "Applied AI",
    description: "Exploring how artificial intelligence can solve practical problems.",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "AI & Automation",
    description: "Understanding how intelligent tools can simplify everyday workflows.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Experimentation",
    description: "Learning, testing and building with emerging AI technologies.",
    icon: Sparkles,
  },
];

export default function AISection() {
  return (
    <section className="ai-section" id="ai">
      <div className="ai-section-inner">
        <div className="ai-topline">
          <span>04 / THE NEXT FRONTIER</span>
          <span>ARTIFICIAL INTELLIGENCE</span>
        </div>

        <div className="ai-main">
          <motion.div
            className="ai-copy"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="ai-eyebrow">A HUMAN PERSPECTIVE ON AI</p>

            <h2>
              AI AMPLIFIES 
              
              <span> HUMAN POTENTIAL.</span>
            </h2>

            <p className="ai-statement">
              THE FUTURE BELONGS TO THOSE WHO WORK WITH AI, NOT AGAINST IT.
            </p>

            <p className="ai-description">
              I'm interested in how artificial intelligence can support
              human creativity, improve the way we work and help solve
              real-world problems. As I pursue my Master's in Information
              Technology specialising in Applied AI, I'm exploring the
              possibilities of this evolving field and learning how to
              put these tools to practical use.
            </p>

            <a href="#contact" className="ai-contact-link">
              LET'S EXPLORE WHAT'S POSSIBLE
              <ArrowUpRight size={17} />
            </a>
          </motion.div>


<motion.div
  className="ai-avatar-stage"
  initial={{ opacity: 0, x: 80 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
>
  {/* <AIAvatar /> */}
  <HeroScene />
</motion.div>
         </div>       

        <div className="ai-focus-grid">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                className="ai-focus-card"
                key={area.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="ai-focus-card-top">
                  <span>{area.number}</span>
                  <Icon size={21} strokeWidth={1.5} />
                </div>

                <h3>{area.title}</h3>
                <p >
                  {area.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

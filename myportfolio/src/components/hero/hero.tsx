
"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AIAvatar from "../ai/ai-avatar";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <div className="hero-scene" />,
});

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <span className="hero-grid" />
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </motion.div>

        <div className="hero-main">
          <div className="hero-text">
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              SOFTWARE ENGINEER & CREATIVE DEVELOPER
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
            >
              I BUILD
              <br />
              DIGITAL
              <br />
              <span>EXPERIENCES.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Combining software engineering, thoughtful design, and
              technology to create meaningful digital experiences.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7 }}
            >
              <a href="#work" className="button-primary">
                EXPLORE MY WORK <ArrowUpRight size={17} />
              </a>

              <a href="#contact" className="button-secondary">
                LET'S TALK
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            {/* <HeroScene /> */}
            <AIAvatar />

            {/* <div className="portrait-frame">
              <Image
                src="/images/aruni.png"
                alt="Portrait of Aruni"
                fill
                sizes="(max-width: 768px) 80vw, 40vw"
                className="portrait-image"
              />
            </div> */}

            <div className="hero-floating-label">
              <span>Explore</span>
              <span>CREATIVE MINDSET</span>
            </div>
          </motion.div>
        </div>

        <div className="hero-bottom">
          <span>BASED IN ADELAIDE, AUSTRALIA</span>
          <a href="#bio">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
          <span>© 2026 ARUNI.</span>
        </div>
      </div>
    </section>
  );
}

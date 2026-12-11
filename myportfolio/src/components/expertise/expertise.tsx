"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Palette,
} from "lucide-react";

import { expertise, type ExpertiseItem } from "@/data/expertise";
import ExpertiseModal from "./expertise-modal";

const icons = {
  business: BriefcaseBusiness,
  developer: Code2,
  design: Palette,
};

export default function Expertise() {
  const [selected, setSelected] = useState<ExpertiseItem | null>(null);

  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-heading">
        <div>
          <p className="expertise-eyebrow">WHAT I BRING TO THE TABLE</p>
          <h2>
            THREE SIDES.
            <br />
            <span>ONE PERSPECTIVE.</span>
          </h2>
        </div>

        <p className="expertise-heading-description">
          My work sits at the intersection of business, technology and
          creativity. Explore the different areas that shape my approach.
        </p>
      </div>

      <div className="expertise-grid">
        {expertise.map((item, index) => {
          const Icon = icons[item.icon];

          return (
            <motion.button
              key={item.id}
              type="button"
              className={`expertise-card ${item.colour}`}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -8, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              aria-label={`Explore ${item.title} expertise`}
            >
              <div className="expertise-card-top">
                <span className="expertise-card-number">
                  {item.number} / 03
                </span>

                <ArrowUpRight
                  className="expertise-card-arrow"
                  size={22}
                />
              </div>

              <div className="expertise-card-main">
                <Icon
                  className="expertise-card-icon"
                  size={35}
                  strokeWidth={1.5}
                />

                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>

              <div className="expertise-card-bottom">
                <span>EXPLORE PROFILE</span>
                <span className="expertise-card-line" />
              </div>
            </motion.button>
          );
        })}
      </div>

      <ExpertiseModal
        item={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
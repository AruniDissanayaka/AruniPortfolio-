
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { credentialGroups } from "@/data/credentials";

export default function Credentials() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenItems((current) => ({
      ...current,
      [id]: !current[id],
    }));
  };

  return (
    <section className="credentials-section" id="experience">
      <div className="credentials-header">
        <p className="credentials-eyebrow">THE JOURNEY SO FAR</p>
        <h2>
          EXPERIENCE
          <br />
          <span>& EDUCATION.</span>
        </h2>
        <p className="credentials-intro">
          A look at the experiences and education that have shaped my
          professional journey.
        </p>
      </div>

      <div className="credentials-groups">
        {credentialGroups.map((group, groupIndex) => (
          <motion.div
            className="credential-group"
            key={group.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: groupIndex * 0.12 }}
          >
            <div className="credential-group-heading">
              <span>{group.eyebrow}</span>
              <h3>{group.heading}</h3>
            </div>

            <div className="credential-list">
              {group.items.map((item, index) => {
                const isOpen = Boolean(openItems[item.id]);

                return (
                  <article
                    className={`credential-item ${isOpen ? "is-open" : ""}`}
                    key={item.id}
                  >
                    <button
                      type="button"
                      className="credential-trigger"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`credential-details-${item.id}`}
                    >
                      <span className="credential-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="credential-main">
                        <span className="credential-title">
                          {item.title}
                        </span>
                        <span className="credential-organisation">
                          {item.organisation}
                        </span>
                      </span>

                      <span className="credential-period">
                        {item.period}
                        {item.status && (
                          <span className="credential-status">
                            {item.status}
                          </span>
                        )}
                      </span>

                      <span className="credential-toggle">
                        <ArrowDown size={18} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`credential-details-${item.id}`}
                          className="credential-details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="credential-details-inner">
                            <p>{item.description}</p>

                            <ul>
                              {item.details.map((detail) => (
                                <li key={detail}>
                                  <ArrowUpRight size={15} />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

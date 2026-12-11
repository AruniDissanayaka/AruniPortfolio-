"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { ExpertiseItem } from "@/data/expertise";

type ExpertiseModalProps = {
  item: ExpertiseItem | null;
  onClose: () => void;
};

export default function ExpertiseModal({
  item,
  onClose,
}: ExpertiseModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className={`expertise-modal-overlay ${item.colour}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.article
            className="expertise-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expertise-modal-title"
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="expertise-modal-close"
              onClick={onClose}
              aria-label="Close profile"
            >
              <X size={21} />
            </button>

            <p className="expertise-modal-number">
              {item.number} / PROFESSIONAL PROFILE
            </p>

            <h2 id="expertise-modal-title">{item.title}</h2>

            <p className="expertise-modal-subtitle">{item.subtitle}</p>

            <div className="expertise-modal-divider" />

            <p className="expertise-modal-introduction">
              {item.introduction}
            </p>

            <h3>BACKGROUND</h3>
            <p className="expertise-modal-background">
              {item.background}
            </p>

            <h3>AREAS OF EXPERIENCE</h3>
            <div className="expertise-modal-skills">
              {item.strengths.map((strength) => (
                <span key={strength}>{strength}</span>
              ))}
            </div>

            <button
              className="expertise-modal-done"
              onClick={onClose}
            >
              CLOSE PROFILE <ArrowUpRight size={17} />
            </button>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { PiLinkedinLogo } from "react-icons/pi";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
const [status, setStatus] = useState<{
  type: "success" | "error";
  message: string;
} | null>(null);

async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setIsSubmitting(true);
  setStatus(null);

  const form = e.currentTarget;
  const formData = new FormData(form);

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Something went wrong.");
    }

    setStatus({
      type: "success",
      message: "Your message has been sent successfully. Thank you!",
    });

    form.reset();
  } catch (error) {
    setStatus({
      type: "error",
      message:
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again.",
    });
  } finally {
    setIsSubmitting(false);
  }
}
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        <div className="contact-topline">
          <span>08 / GET IN TOUCH</span>
          <span>HAVE A PROJECT IN MIND?</span>
        </div>

        <div className="contact-layout">

          {/* LEFT CONTENT */}
          <motion.div
            className="contact-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="contact-eyebrow">
              LET'S START A CONVERSATION
            </p>

            <h2>
              HAVE AN
              <br />
              IDEA?
              <br />
              <span>LET'S TALK.</span>
            </h2>

            <p className="contact-description">
              Whether you have a project in mind, a collaboration
              opportunity or simply want to connect, I'd love to
              hear from you.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Phone size={19} />
                </div>
                <div>
                  <span>PHONE</span>
                  <p>+61 422 521 717</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <PiLinkedinLogo size={19} />
                </div>
                <div>
                  <span>LINKEDIN</span>
                  <p>
                  <a
                    href="https://www.linkedin.com/in/aruni/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                    onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                  >
                    Connect with me on LinkedIn.
                  </a>
                  </p>
                </div>
              </div>



              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Mail size={19} />
                </div>
                <div>
                  <span>EMAIL</span>
                  <p>erandika01@gmail.com</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <span>LOCATION</span>
                  <p>Adelaide, Australia</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="contact-form-heading">
              <div>
                <span>01 / YOUR MESSAGE</span>
                <h3>Tell me about it.</h3>
              </div>
              <ArrowUpRight size={25} />
            </div>

<form className="contact-form" onSubmit={handleSubmit}>
  <div className="contact-input-row">
    <div className="contact-field">
      <label htmlFor="contact-name">YOUR NAME</label>
      <input
        id="contact-name"
        name="name"
        type="text"
        placeholder="John Smith"
        maxLength={100}
        required
      />
    </div> 

    <div className="contact-field">
      <label htmlFor="contact-email">EMAIL ADDRESS</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        placeholder="john@example.com"
        maxLength={254}
        required
      />
    </div>
  </div>

  <div className="contact-field">
    <label htmlFor="contact-subject">SUBJECT</label>
    <input
      id="contact-subject"
      name="subject"
      type="text"
      placeholder="What would you like to discuss?"
      maxLength={200}
      required
    />
  </div>

  <div className="contact-field">
    <label htmlFor="contact-message">YOUR MESSAGE</label>
    <textarea
      id="contact-message"
      name="message"
      rows={5}
      maxLength={5000}
      placeholder="Tell me a little about your idea or enquiry..."
      required
    />
  </div>

  <button
    type="submit"
    className="contact-submit"
    disabled={isSubmitting}
  >
    {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
    <ArrowUpRight size={18} />
  </button>

  {status && (
    <p
      className={`contact-status ${status.type}`}
      role="status"
      aria-live="polite"
    >
      {status.message}
    </p>
  )}

  <p className="contact-form-note">
    Your message will be handled privately.
  </p>
</form>

          </motion.div>
        </div>

        <div className="contact-bottom">
          <span>GOOD IDEAS START WITH A CONVERSATION.</span>
          <span>ARUNI. © 2026</span>
        </div>

      </div>
    </section>
  );
}

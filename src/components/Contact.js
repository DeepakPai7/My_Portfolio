"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import Reveal from "./Reveal";
import styles from "./Contact.module.css";

/**
 * Contact Form Integration Point
 * -----------------------------------------------------------------------------
 * This portfolio intentionally does NOT include a fake backend.
 * To receive real messages, set `CONTACT_FORM_ENDPOINT` below (or via an env
 * variable `NEXT_PUBLIC_CONTACT_ENDPOINT`) to a service such as:
 *   - Formspree:  https://formspree.io/f/your-form-id
 *   - Web3Forms:  https://api.web3forms.com/submit
 *   - Your own Next.js Route Handler (e.g. /api/contact using Resend/Nodemailer)
 */
const CONTACT_FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please add a short subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write a message.";
  } else if (values.message.trim().length < 12) {
    errors.message = "Message should be at least 12 characters long.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});

    // If an external endpoint is configured, submit the form payload to it
    if (CONTACT_FORM_ENDPOINT) {
      setSubmitting(true);
      try {
        const res = await fetch(CONTACT_FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        setForm(initialForm);
        setStatus({
          type: "success",
          text: "Thanks for reaching out! Your message has been sent successfully.",
        });
      } catch {
        setStatus({
          type: "error",
          text: "Something went wrong while sending your message. Please try again or reach out via email directly.",
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No backend configured yet — provide honest client-side validation feedback
    setForm(initialForm);
    setStatus({
      type: "success",
      text: "Form validated! No email backend is connected yet — configure NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. Formspree or Resend) as documented in README.md to deliver real messages.",
    });
  };

  const githubExternal = Boolean(siteConfig.social.github);
  const linkedinExternal = Boolean(siteConfig.social.linkedin);

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">06 / Contact</span>
            <h2 id="contact-heading" className="section-title">
              Have an Idea? Let&apos;s Connect.
            </h2>
          </div>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={60} className={styles.infoCol}>
            <p className={styles.introText}>
              I&apos;m always open to connecting with fellow developers,
              collaborating on interesting projects, learning about hackathon
              teams, or exploring future internship opportunities.
            </p>

            <div className={styles.channels}>
              <div className={styles.channelCard}>
                <div className={styles.channelLeft}>
                  <span className={styles.channelIcon} aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <div className={styles.channelMeta}>
                    <span className={styles.channelLabel}>
                      Email {siteConfig.social.emailIsPlaceholder ? "(Placeholder)" : ""}
                    </span>
                    <span className={styles.channelValue}>
                      {siteConfig.social.email}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={12} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {githubExternal ? (
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelCard}
                >
                  <div className={styles.channelLeft}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      <Github size={16} />
                    </span>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>GitHub</span>
                      <span className={styles.channelValue}>
                        {siteConfig.social.githubHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <div className={styles.channelCard}>
                  <div className={styles.channelLeft}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      <Github size={16} />
                    </span>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>GitHub</span>
                      <span className={styles.channelValue}>
                        {siteConfig.social.githubHandle}
                      </span>
                    </div>
                  </div>
                  <span className={styles.channelHint}>Add URL</span>
                </div>
              )}

              {linkedinExternal ? (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelCard}
                >
                  <div className={styles.channelLeft}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      <Linkedin size={16} />
                    </span>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>LinkedIn</span>
                      <span className={styles.channelValue}>
                        {siteConfig.social.linkedinHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <div className={styles.channelCard}>
                  <div className={styles.channelLeft}>
                    <span className={styles.channelIcon} aria-hidden="true">
                      <Linkedin size={16} />
                    </span>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>LinkedIn</span>
                      <span className={styles.channelValue}>
                        {siteConfig.social.linkedinHandle}
                      </span>
                    </div>
                  </div>
                  <span className={styles.channelHint}>Add URL</span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className={styles.formCard}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className={styles.form}
                aria-label="Contact form"
              >
                <div className={styles.rowTwo}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                      className={`${styles.input} ${errors.name ? styles.inputError : ""
                        }`}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                    />
                    {errors.name && (
                      <span id="error-name" className={styles.errorText}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={`${styles.input} ${errors.email ? styles.inputError : ""
                        }`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "error-email" : undefined
                      }
                    />
                    {errors.email && (
                      <span id="error-email" className={styles.errorText}>
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-subject" className={styles.label}>
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project idea, collaboration, or hello"
                    className={`${styles.input} ${errors.subject ? styles.inputError : ""
                      }`}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "error-subject" : undefined
                    }
                  />
                  {errors.subject && (
                    <span id="error-subject" className={styles.errorText}>
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about what you'd like to discuss..."
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ""
                      }`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "error-message" : undefined
                    }
                  />
                  {errors.message && (
                    <span id="error-message" className={styles.errorText}>
                      {errors.message}
                    </span>
                  )}
                </div>

                {status.type !== "idle" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`${styles.feedback} ${status.type === "success"
                      ? styles.feedbackSuccess
                      : styles.feedbackError
                      }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2
                        size={17}
                        className={styles.feedbackIcon}
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        size={17}
                        className={styles.feedbackIcon}
                        aria-hidden="true"
                      />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className={styles.submitRow}>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                    <Send size={15} aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

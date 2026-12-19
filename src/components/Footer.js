"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import styles from "./Footer.module.css";

export default function Footer() {
  const [showFloating, setShowFloating] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const githubHref = siteConfig.social.github || "#contact";
  const githubExternal = Boolean(siteConfig.social.github);
  const linkedinHref = siteConfig.social.linkedin || "#contact";
  const linkedinExternal = Boolean(siteConfig.social.linkedin);

  return (
    <>
      <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.topRow}>
            <div className={styles.brandCol}>
              <span className={styles.brandName}>{siteConfig.name}</span>
              <p className={styles.tagline}>{siteConfig.tagline}</p>
            </div>

            <div className={styles.rightActions}>
              <a
                href={githubHref}
                target={githubExternal ? "_blank" : undefined}
                rel={githubExternal ? "noopener noreferrer" : undefined}
                className={styles.socialBtn}
                aria-label="GitHub"
                title={
                  githubExternal
                    ? "GitHub"
                    : "GitHub — add URL in src/data/portfolio.js"
                }
              >
                <Github size={16} />
              </a>
              <a
                href={linkedinHref}
                target={linkedinExternal ? "_blank" : undefined}
                rel={linkedinExternal ? "noopener noreferrer" : undefined}
                className={styles.socialBtn}
                aria-label="LinkedIn"
                title={
                  linkedinExternal
                    ? "LinkedIn"
                    : "LinkedIn — add URL in src/data/portfolio.js"
                }
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#contact"
                className={styles.socialBtn}
                aria-label="Contact section"
                title="Contact"
              >
                <Mail size={16} />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className={styles.backTopBtn}
                aria-label="Back to top"
              >
                <ArrowUp size={14} aria-hidden="true" />
                <span>Top</span>
              </button>
            </div>
          </div>

          <div className={styles.bottomRow}>
            <span>
              &copy; {year} {siteConfig.name}. All rights reserved.
            </span>
            <span>Built with Next.js, React &amp; CSS</span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={scrollToTop}
        className={`${styles.floatingTop} ${
          showFloating ? styles.floatingTopVisible : ""
        }`}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <ArrowUp size={17} strokeWidth={1.9} />
      </button>
    </>
  );
}

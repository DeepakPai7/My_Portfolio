"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const githubHref = siteConfig.social.github || "#contact";
  const githubExternal = Boolean(siteConfig.social.github);
  const linkedinHref = siteConfig.social.linkedin || "#contact";
  const linkedinExternal = Boolean(siteConfig.social.linkedin);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${scrolled || mobileOpen ? styles.scrolled : ""}`}
    >
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.brand} aria-label={`${siteConfig.name} home`}>
          <span className={styles.brandMark} aria-hidden="true">
            {siteConfig.monogram}
            <span className={styles.brandDot} />
          </span>
          <span className={styles.brandName}>{siteConfig.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Primary navigation">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <a
            href={githubHref}
            target={githubExternal ? "_blank" : undefined}
            rel={githubExternal ? "noopener noreferrer" : undefined}
            className={`${styles.iconLink} ${styles.desktopSocial} ${
              !githubExternal ? styles.iconPlaceholder : ""
            }`}
            aria-label={
              githubExternal
                ? "GitHub profile"
                : "GitHub profile (add link in portfolio.js)"
            }
            title={
              githubExternal
                ? "GitHub"
                : "GitHub — add your URL in src/data/portfolio.js"
            }
          >
            <Github size={15} strokeWidth={1.8} />
          </a>
          <a
            href={linkedinHref}
            target={linkedinExternal ? "_blank" : undefined}
            rel={linkedinExternal ? "noopener noreferrer" : undefined}
            className={`${styles.iconLink} ${styles.desktopSocial} ${
              !linkedinExternal ? styles.iconPlaceholder : ""
            }`}
            aria-label={
              linkedinExternal
                ? "LinkedIn profile"
                : "LinkedIn profile (add link in portfolio.js)"
            }
            title={
              linkedinExternal
                ? "LinkedIn"
                : "LinkedIn — add your URL in src/data/portfolio.js"
            }
          >
            <Linkedin size={15} strokeWidth={1.8} />
          </a>
          <span className={styles.divider} aria-hidden="true" />
          <ThemeToggle />
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className={styles.mobileMenu}>
          <nav aria-label="Mobile navigation" className={styles.mobileNavList}>
            {navLinks.map((link, idx) => {
              const id = link.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`${styles.mobileNavLink} ${
                    isActive ? styles.mobileNavLinkActive : ""
                  }`}
                >
                  <span>{link.label}</span>
                  <span className={styles.mobileIndex}>
                    {String(idx).padStart(2, "0")}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className={styles.mobileSocials}>
            <a
              href={githubHref}
              target={githubExternal ? "_blank" : undefined}
              rel={githubExternal ? "noopener noreferrer" : undefined}
              onClick={handleLinkClick}
              className={styles.mobileSocialBtn}
            >
              <Github size={15} />
              <span>{githubExternal ? "GitHub" : "GitHub (add link)"}</span>
            </a>
            <a
              href={linkedinHref}
              target={linkedinExternal ? "_blank" : undefined}
              rel={linkedinExternal ? "noopener noreferrer" : undefined}
              onClick={handleLinkClick}
              className={styles.mobileSocialBtn}
            >
              <Linkedin size={15} />
              <span>{linkedinExternal ? "LinkedIn" : "LinkedIn (add link)"}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

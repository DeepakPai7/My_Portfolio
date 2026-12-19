"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  FileCode2,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from "lucide-react";
import { heroContent, projects, siteConfig } from "@/data/portfolio";
import styles from "./Hero.module.css";

const terminalCommands = {
  whoami: {
    cmd: "whoami",
    output: [
      "Deepak Pai — CSE Student @ Sahyadri College (2029)",
      "Focus: Full-Stack Web Development & DSA",
      "Location: Mangaluru, Karnataka, India",
    ],
  },
  projects: {
    cmd: "ls ./projects",
    output: projects.map((p) => `${p.index}/  ${p.title}  [${p.category}]`),
  },
  stack: {
    cmd: "cat stack.txt",
    output: [
      "Languages : C++, Python, JavaScript",
      "Frontend  : HTML, CSS, React, Next.js",
      "Tools     : Git, GitHub, VS Code",
    ],
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState("config");
  const [activeCmd, setActiveCmd] = useState("whoami");

  const githubHref = siteConfig.social.github || "#contact";
  const githubExternal = Boolean(siteConfig.social.github);
  const linkedinHref = siteConfig.social.linkedin || "#contact";
  const linkedinExternal = Boolean(siteConfig.social.linkedin);

  return (
    <section id="home" className={styles.hero} aria-label="Introduction">
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.accentWash} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.statusPill}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{siteConfig.availability.status}</span>
          </div>

          <p className={styles.greeting}>{heroContent.greeting}</p>

          <h1 className={styles.headline}>
            Building Ideas Into{" "}
            <span className={styles.headlineAccent}>Digital Experiences.</span>
          </h1>

          <p className={styles.description}>{heroContent.description}</p>

          <div className={styles.ctaGroup}>
            <a href={heroContent.primaryCta.href} className="btn btn-primary">
              <span>{heroContent.primaryCta.label}</span>
              <ArrowRight size={16} />
            </a>
            <a href={heroContent.secondaryCta.href} className="btn btn-secondary">
              {heroContent.secondaryCta.label}
            </a>
          </div>

          <div className={styles.metaRow}>
            <div className={styles.metaItems}>
              <span className={styles.metaItem}>
                <Calendar size={14} aria-hidden="true" />
                <span>Class of {siteConfig.graduationYear}</span>
              </span>
              <span className={styles.metaItem}>
                <MapPin size={14} aria-hidden="true" />
                <span>{siteConfig.shortLocation}</span>
              </span>
            </div>

            <div className={styles.socialLinks}>
              <a
                href={githubHref}
                target={githubExternal ? "_blank" : undefined}
                rel={githubExternal ? "noopener noreferrer" : undefined}
                className={styles.socialLink}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={linkedinHref}
                target={linkedinExternal ? "_blank" : undefined}
                rel={linkedinExternal ? "noopener noreferrer" : undefined}
                className={styles.socialLink}
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Profile Portrait + Compact Interactive Developer Workbench */}
        <div className={styles.visualWrap}>
          {/*
            REPLACE PLACEHOLDER PHOTO:
            Update `siteConfig.profileImage.src` in `src/data/portfolio.js`
            after placing your actual portrait image in `public/images/`.
          */}
          <div className={styles.portraitShell}>
            <figure className={styles.portraitCard}>
              <div className={styles.portraitMedia}>
                <Image
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 980px) 340px, 440px"
                  className={styles.portraitImg}
                />
              </div>
              <figcaption className={styles.portraitCaption}>
                <span className={styles.portraitName}>
                  <span className={styles.portraitDot} aria-hidden="true" />
                  <span>{siteConfig.name}</span>
                </span>
                <span className={styles.portraitMeta}>
                  {siteConfig.profileImage.isPlaceholder
                    ? `Placeholder · CSE '${siteConfig.graduationYear.slice(-2)}`
                    : `CSE '${siteConfig.graduationYear.slice(-2)} · ${siteConfig.shortLocation}`}
                </span>
              </figcaption>
            </figure>
          </div>

          <div
            className={styles.workbench}
            role="region"
            aria-label="Developer profile code preview"
          >
            <div className={styles.titlebar}>
              <div className={styles.windowDots} aria-hidden="true">
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </div>

              <div className={styles.tabs} role="tablist" aria-label="Code tabs">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "config"}
                  className={`${styles.tab} ${
                    activeTab === "config" ? styles.tabActive : ""
                  }`}
                  onClick={() => setActiveTab("config")}
                >
                  <FileCode2 size={12} aria-hidden="true" />
                  <span>developer.js</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "terminal"}
                  className={`${styles.tab} ${
                    activeTab === "terminal" ? styles.tabActive : ""
                  }`}
                  onClick={() => setActiveTab("terminal")}
                >
                  <Terminal size={12} aria-hidden="true" />
                  <span>terminal</span>
                </button>
              </div>
            </div>

            <div className={styles.editorBody}>
              {activeTab === "config" ? (
                <div role="tabpanel" aria-label="developer.js">
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>1</span>
                    <span>
                      <span className={styles.kw}>const</span>{" "}
                      <span className={styles.fn}>developer</span>{" "}
                      <span className={styles.punct}>= {"{"}</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>2</span>
                    <span>
                      {"  "}name<span className={styles.punct}>:</span>{" "}
                      <span className={styles.str}>&quot;{siteConfig.name}&quot;</span>
                      <span className={styles.punct}>,</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>3</span>
                    <span>
                      {"  "}college<span className={styles.punct}>:</span>{" "}
                      <span className={styles.str}>&quot;Sahyadri College&quot;</span>
                      <span className={styles.punct}>,</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>4</span>
                    <span>
                      {"  "}classOf<span className={styles.punct}>:</span>{" "}
                      <span className={styles.num}>{siteConfig.graduationYear}</span>
                      <span className={styles.punct}>,</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>5</span>
                    <span>
                      {"  "}focus<span className={styles.punct}>: [</span>
                      <span className={styles.str}>&quot;Web Dev&quot;</span>
                      <span className={styles.punct}>, </span>
                      <span className={styles.str}>&quot;DSA&quot;</span>
                      <span className={styles.punct}>, </span>
                      <span className={styles.str}>&quot;Projects&quot;</span>
                      <span className={styles.punct}>],</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>6</span>
                    <span>
                      {"  "}
                      <span className={styles.fn}>mindset</span>
                      <span className={styles.punct}>: () =&gt;</span>{" "}
                      <span className={styles.str}>&quot;learn &amp; ship&quot;</span>
                    </span>
                  </div>
                  <div className={styles.codeLine}>
                    <span className={styles.lineNum}>7</span>
                    <span>
                      <span className={styles.punct}>{"};"}</span>
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  role="tabpanel"
                  aria-label="Interactive terminal"
                  className={styles.terminal}
                >
                  <div className={styles.termActions}>
                    {Object.entries(terminalCommands).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveCmd(key)}
                        className={`${styles.termBtn} ${
                          activeCmd === key ? styles.termBtnActive : ""
                        }`}
                      >
                        $ {item.cmd}
                      </button>
                    ))}
                  </div>

                  <div>
                    <div>
                      <span className={styles.termPrompt}>deepak@dev:~$</span>
                      <span className={styles.termCmd}>
                        {terminalCommands[activeCmd].cmd}
                      </span>
                    </div>
                    <div className={styles.termOutput} style={{ marginTop: 10 }}>
                      {terminalCommands[activeCmd].output.map((line, i) => (
                        <span key={i} className={styles.termOutputLine}>
                          {line}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.workbenchFooter}>
              <span className={styles.footerBadge}>
                <span className={styles.footerDot} aria-hidden="true" />
                <span>
                  {activeTab === "config" ? "JavaScript (ES6+)" : "bash"}
                </span>
              </span>
              <span>{siteConfig.department}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

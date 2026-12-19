"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, FolderPlus, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import styles from "./Projects.module.css";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">03 / Projects</span>
            <h2 id="projects-heading" className="section-title">
              Selected Projects
            </h2>
            <p className="section-subtitle">
              Practical applications built to explore real ideas, sharpen
              frontend and API skills, and grow through hands-on engineering.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`${styles.filterBtn} ${activeCategory === category ? styles.filterBtnActive : ""
                  }`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className={styles.list}>
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal key={project.id} delay={idx * 70}>
                <article
                  className={`${styles.card} ${isReversed ? styles.cardReversed : ""
                    }`}
                >
                  <div className={styles.previewPane}>
                    <ProjectPreview type={project.previewType} />
                  </div>

                  <div className={styles.contentPane}>
                    <div>
                      <div className={styles.topMeta}>
                        <span className={styles.projectIndex}>
                          Project {project.index}
                        </span>
                        <span className={styles.categoryTag}>
                          {project.category}
                        </span>
                      </div>

                      <h3 className={styles.projectTitle}>{project.title}</h3>
                      <p className={styles.projectSummary}>{project.summary}</p>

                      {project.highlights?.length > 0 && (
                        <ul className={styles.highlights}>
                          {project.highlights.map((item, i) => (
                            <li key={i} className={styles.highlightItem}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className={styles.techStack} aria-label="Technologies used">
                        {project.techStack.map((tech) => (
                          <span key={tech} className={styles.techTag}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.linksRow}>



                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className={styles.extendNote}>
            <FolderPlus size={15} aria-hidden="true" />

          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { Compass } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import Reveal from "./Reveal";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">02 / Skills</span>
            <h2 id="skills-heading" className="section-title">
              Technologies I Work &amp; Learn With
            </h2>
            <p className="section-subtitle">
              A focused toolkit I&apos;m actively practicing across programming
              fundamentals, frontend development, and modern engineering
              workflows.
            </p>
          </div>
        </Reveal>

        <div className={styles.matrix}>
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 70}
              className={styles.row}
            >
              <div className={styles.meta}>
                <div className={styles.titleLine}>
                  <span className={styles.index}>{category.index}</span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>
                <p className={styles.categoryNote}>{category.note}</p>
              </div>

              <div className={styles.tags}>
                {category.items.map((skill) => (
                  <div key={skill.name} className={styles.skillChip}>
                    <span className={styles.skillName}>
                      <span className={styles.skillDot} aria-hidden="true" />
                      {skill.name}
                    </span>
                    <span className={styles.skillStage}>{skill.stage}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className={styles.footnote}>
            <Compass size={15} aria-hidden="true" />
            <span>
              Always learning — currently deepening my foundations in DSA,
              React patterns, and full-stack Next.js development.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

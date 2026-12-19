import { Award, Code2, Medal, Trophy } from "lucide-react";
import { achievements } from "@/data/portfolio";
import Reveal from "./Reveal";
import styles from "./Achievements.module.css";

const categoryIcons = {
  "Programming Certificate": Code2,
  "Technical Certification": Award,
  "Hackathon Participation": Trophy,
  "College Achievement": Medal,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">05 / Achievements</span>
            <h2 id="achievements-heading" className="section-title">
              Achievements &amp; Certifications
            </h2>
            <p className="section-subtitle">
              A dedicated space for programming certificates, technical
              credentials, hackathon participation, and college recognitions.
            </p>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className={styles.grid}>
            {achievements.map((item) => {
              const Icon = categoryIcons[item.category] || Award;
              return (
                <article key={item.id} className={styles.card}>
                  <div>
                    <div className={styles.top}>
                      <span className={styles.category}>
                        <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                        <span>{item.category}</span>
                      </span>
                      {item.isPlaceholder && (
                        <span className={styles.placeholderTag}>
                          Placeholder
                        </span>
                      )}
                    </div>

                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.description}>{item.description}</p>
                  </div>

                  <div className={styles.footer}>
                    <span>{item.issuer}</span>
                    <span>{item.date}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className={styles.note}>

            {/* No fabricated awards are listed here — update the{" "}
            <code className="mono">achievements</code> array in{" "}
            <code className="mono">src/data/portfolio.js</code> as you complete
            certifications and events. */}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

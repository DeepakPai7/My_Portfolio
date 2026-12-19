import { MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import Reveal from "./Reveal";
import styles from "./Experience.module.css";

const futureAreas = [
  "Internships",
  "College Activities",
  "Hackathons",
  "Technical Volunteering",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">04 / Experience</span>
            <h2 id="experience-heading" className="section-title">
              Experience &amp; Involvement
            </h2>
            <p className="section-subtitle">
              A timeline of campus volunteering and an evolving space for
              upcoming internships, hackathons, and technical activities.
            </p>
          </div>
        </Reveal>

        <div className={styles.timeline}>
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 80} className={styles.item}>
              <div className={styles.periodCol}>
                <span className={styles.period}>{exp.period}</span>
                <span className={styles.type}>{exp.type}</span>
              </div>

              <div className={styles.railCol} aria-hidden="true">
                <span className={styles.line} />
                <span
                  className={`${styles.marker} ${
                    exp.isPlaceholder ? styles.markerPlaceholder : ""
                  }`}
                />
              </div>

              <article
                className={`${styles.card} ${
                  exp.isPlaceholder ? styles.cardPlaceholder : ""
                }`}
              >
                <div className={styles.cardHeader}>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <span
                    className={`${styles.badge} ${
                      exp.isPlaceholder ? styles.badgePlaceholder : ""
                    }`}
                  >
                    {exp.isPlaceholder ? "Editable Slot" : exp.type}
                  </span>
                </div>

                <div className={styles.orgRow}>
                  <span>{exp.organization}</span>
                  <span className={styles.location}>
                    <MapPin size={13} aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>

                <p className={styles.description}>{exp.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180} className={styles.categoriesStrip}>
          <span className={styles.stripLabel}>Planned sections:</span>
          {futureAreas.map((area) => (
            <span key={area} className={styles.stripTag}>
              {area}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

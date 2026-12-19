import { Binary, Globe, GraduationCap, Layers, Sparkles } from "lucide-react";
import { aboutContent } from "@/data/portfolio";
import Reveal from "./Reveal";
import styles from "./About.module.css";

const iconMap = {
  globe: Globe,
  layers: Layers,
  binary: Binary,
  sparkles: Sparkles,
};

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">01 / About</span>
            <h2 id="about-heading" className="section-title">
              {aboutContent.heading}
            </h2>
          </div>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={60} className={styles.prose}>
            {aboutContent.paragraphs.map((text, index) => (
              <p key={index} className={styles.paragraph}>
                {text}
              </p>
            ))}
          </Reveal>

          <Reveal delay={140} className={styles.sidebar}>
            <aside className={styles.eduCard} aria-label="Education details">
              <div className={styles.eduHeader}>
                <span className={styles.eduIcon} aria-hidden="true">
                  <GraduationCap size={17} strokeWidth={1.8} />
                </span>
                <span className={styles.eduLabel}>Education</span>
              </div>

              <h3 className={styles.eduInstitution}>
                {aboutContent.education.institution}
              </h3>
              <p className={styles.eduDegree}>{aboutContent.education.degree}</p>

              <div className={styles.eduMeta}>
                <span>{aboutContent.education.location}</span>
                <span className={styles.eduYear}>
                  Expected Graduation: {aboutContent.education.expectedGraduation}
                </span>
              </div>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={180} className={styles.interestsWrap}>
          <h3 className={styles.interestsHeading}>Interests &amp; Focus Areas</h3>
          <div className={styles.interestsGrid}>
            {aboutContent.interests.map((item) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <div key={item.label} className={styles.interestItem}>
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className={styles.interestIcon}
                    aria-hidden="true"
                  />
                  <h4 className={styles.interestTitle}>{item.label}</h4>
                  <p className={styles.interestDesc}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Icon } from "../../icons";
import { about, team } from "../../../data/team";
import styles from "./Team.module.css";

export function Team() {
  return (
    <Section id="nosotros" tinted>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("nosotros")}
            eyebrow="Nosotros"
            title="Tres socios, una misma obsesión"
            description={about.intro}
          />
        </Reveal>

        <div className={styles.intro}>
          <Reveal delay={80} className={styles.statement}>
            <span className={styles.statementLabel}>Misión</span>
            <p className={styles.statementText}>{about.mission}</p>
          </Reveal>
          <Reveal delay={140} className={styles.statement}>
            <span className={styles.statementLabel}>Visión</span>
            <p className={styles.statementText}>{about.vision}</p>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {team.map((member, index) => (
            <Reveal key={member.id} as="li" delay={index * 90} className={styles.card}>
              <span className={styles.avatar} aria-hidden="true">
                {member.initials}
              </span>

              <div>
                <h3 className={styles.name}>{member.name}</h3>
                <span className={styles.role}>{member.role}</span>
              </div>

              <p className={styles.focus}>{member.focus}</p>

              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  className={styles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="linkedin" size={14} />
                  Ver perfil
                </a>
              ) : null}
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

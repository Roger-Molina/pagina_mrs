import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Icon } from "../../icons";
import { advantages } from "../../../data/advantages";
import { about } from "../../../data/team";
import styles from "./Advantages.module.css";

export function Advantages() {
  return (
    <Section id="ventajas" divided>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("ventajas")}
            eyebrow="Por qué nosotros"
            title="Lo que nos hace distintos"
            description="Somos una firma joven, y eso se nota en cómo trabajamos: con foco, cercanía y sin burocracia."
          />
        </Reveal>

        <div className={styles.layout}>
          <ul className={styles.list}>
            {advantages.map((advantage, index) => (
              <Reveal
                key={advantage.id}
                as="li"
                delay={index * 80}
                className={styles.item}
              >
                <span className={styles.iconBox}>
                  <Icon name={advantage.icon} size={20} />
                </span>
                <div>
                  <h3 className={styles.title}>{advantage.title}</h3>
                  <p className={styles.text}>{advantage.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={140} className={styles.quote}>
            <p className={styles.quoteText}>{about.mission}</p>
            <div className={styles.quoteMeta}>
              <span className={styles.quoteLabel}>Nuestra misión</span>
              <span className={styles.quoteValue}>Devs MRS S. de R.L.</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

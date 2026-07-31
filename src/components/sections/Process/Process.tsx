import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Icon } from "../../icons";
import { processSteps } from "../../../data/process";
import { useElementScrollProgress } from "../../../hooks/useElementScrollProgress";
import styles from "./Process.module.css";

const guarantees = [
  "Alcance y precio definidos por escrito antes de empezar",
  "Un punto de contacto directo, sin intermediarios",
  "El código y los modelos quedan en su poder",
  "Documentación y capacitación incluidas",
];

export function Process() {
  const { ref, progress } = useElementScrollProgress<HTMLDivElement>();

  return (
    <Section id="proceso" tinted>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("proceso")}
            eyebrow="Proceso"
            title="Cómo trabajamos"
            description="Un método corto y transparente. Usted sabe en qué punto está el proyecto en todo momento."
          />
        </Reveal>

        <div className={styles.layout}>
          <div ref={ref} className={styles.timeline}>
            <div className={styles.rail} aria-hidden="true">
              <div className={styles.railFill} style={{ transform: `scaleY(${progress})` }} />
            </div>

            <ol className={styles.steps}>
              {processSteps.map((step, index) => {
              // El nodo se ilumina cuando el relleno del riel lo alcanza.
                const isReached = progress >= index / processSteps.length + 0.02;

                return (
                  <li key={step.id} className={styles.step}>
                    <span
                      className={[styles.node, isReached && styles.nodeReached]
                        .filter(Boolean)
                        .join(" ")}
                      aria-hidden="true"
                    >
                      {step.index}
                    </span>

                    <div className={styles.stepHead}>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <span className={styles.stepMeta}>{step.meta}</span>
                    </div>
                    <p className={styles.stepText}>{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <Reveal delay={120} className={styles.aside}>
            <span className={styles.asideIcon}>
              <Icon name="shield" size={20} />
            </span>
            <h3 className={styles.asideTitle}>Nuestro compromiso</h3>
            <p className={styles.asideText}>
              Contratar consultoría no debería ser un salto al vacío. Estas son las condiciones
              con las que trabajamos en todos nuestros proyectos.
            </p>

            <ul className={styles.asideList}>
              {guarantees.map((item) => (
                <li key={item} className={styles.asideItem}>
                  <Icon name="check" size={14} className={styles.asideCheck} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

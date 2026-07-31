import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Button } from "../../ui/Button/Button";
import { ServiceCard } from "./ServiceCard";
import { services } from "../../../data/services";
import styles from "./Services.module.css";

export function Services() {
  return (
    <Section id="servicios" divided>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("servicios")}
            eyebrow="Servicios"
            title="Seis formas de sacarle valor a sus datos"
            description="Desde ordenar la información hasta operar el área completa. Puede empezar por donde más le duela."
          />
        </Reveal>

        <ul className={styles.grid}>
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} delay={index * 70} />
          ))}
        </ul>

        <Reveal className={styles.footer}>
          <p className={styles.footerText}>
            <span className={styles.footerStrong}>¿No sabe cuál necesita?</span>
            Empecemos por un diagnóstico: revisamos su situación y le decimos qué tiene sentido
            hacer primero.
          </p>
          <Button href="#contacto" variant="secondary" iconEnd="arrowRight">
            Conversemos
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}

import { Container } from "../../ui/Container/Container";
import { Button } from "../../ui/Button/Button";
import { Pill } from "../../ui/Pill/Pill";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { HeroVisual } from "./HeroVisual";
import { site } from "../../../data/site";
import styles from "./Hero.module.css";

/** Señales de confianza: qué somos, en tres datos verificables. */
const facts: { icon: IconName; strong: string; text: string }[] = [
  { icon: "pin", strong: "Tegucigalpa", text: "Honduras y Centroamérica" },
  { icon: "users", strong: "Tres socios", text: "Ingeniería y matemáticas" },
  { icon: "shield", strong: "Sociedad constituida", text: "S. de R.L. formal" },
];

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-titulo">
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Reveal>
              <Pill withDot>Aceptando nuevos proyectos</Pill>
            </Reveal>

            <Reveal delay={80}>
              <h1 id="hero-titulo" className={styles.title}>
                Convertimos sus datos en <span className={styles.titleAccent}>decisiones</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className={styles.lead}>
                Somos una firma hondureña de consultoría en inteligencia de negocios, ciencia de
                datos y desarrollo de software. Ayudamos a las empresas a medir, entender y
                automatizar su operación.
              </p>
            </Reveal>

            <Reveal delay={240} className={styles.actions}>
              <Button href="#contacto" size="lg" iconEnd="arrowRight">
                Agenda una consulta
              </Button>
              <Button href="#servicios" size="lg" variant="secondary">
                Ver servicios
              </Button>
            </Reveal>

            <Reveal delay={320} className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.strong} className={styles.fact}>
                  <span className={styles.factIcon}>
                    <Icon name={fact.icon} size={16} />
                  </span>
                  <span className={styles.factText}>
                    <span className={styles.factStrong}>{fact.strong}</span>
                    {fact.text}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>

          <div className={styles.visual}>
            <HeroVisual />
          </div>
        </div>
      </Container>

      <span className="sr-only">
        {site.legalName} — {site.tagline} en {site.location}.
      </span>
    </section>
  );
}

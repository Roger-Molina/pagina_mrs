import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Button } from "../../ui/Button/Button";
import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { mailtoUrl, site, whatsappUrl } from "../../../data/site";
import styles from "./Contact.module.css";

interface Channel {
  icon: IconName;
  label: string;
  value: string;
  /** Sin href, la tarjeta es informativa y no reacciona al cursor. */
  href?: string;
  external?: boolean;
}

const channels: Channel[] = [
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: site.contact.whatsappDisplay,
    href: whatsappUrl,
    external: true,
  },
  {
    icon: "mail",
    label: "Correo",
    value: site.contact.email,
    href: mailtoUrl,
  },
  {
    icon: "pin",
    label: "Ubicación",
    value: site.location,
  },
];

export function Contact() {
  return (
    <Section id="contacto" divided>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("contacto")}
            centered
            eyebrow="Contacto"
            title="Conversemos sobre sus datos"
            description="La primera conversación no cuesta nada y suele aclarar bastante. Cuéntenos qué necesita y le decimos con franqueza si podemos ayudarle."
          />
        </Reveal>

        <ul className={styles.channels}>
          {channels.map((channel, index) => {
            const content = (
              <>
                <span className={styles.channelIcon}>
                  <Icon name={channel.icon} size={21} />
                </span>
                <span>
                  <span className={styles.channelLabel}>{channel.label}</span>
                  <span className={styles.channelValue}>{channel.value}</span>
                </span>
                {channel.href ? (
                  <Icon name="arrowUpRight" size={16} className={styles.channelArrow} />
                ) : null}
              </>
            );

            return (
              <Reveal key={channel.label} as="li" delay={index * 80}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className={styles.channel}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : null)}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={styles.channel}>{content}</div>
                )}
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={160} className={styles.cta}>
          <h3 className={styles.ctaTitle}>Escríbanos y agendamos una llamada</h3>
          <p className={styles.ctaText}>
            Cuéntenos en una línea qué necesita resolver — reportería manual, un sistema a la
            medida, un equipo de datos — y coordinamos una conversación sin compromiso.
          </p>

          <div className={styles.ctaActions}>
            <Button href={whatsappUrl} size="lg" iconStart="whatsapp">
              Escribir por WhatsApp
            </Button>
            <Button href={mailtoUrl} size="lg" variant="secondary" iconStart="mail">
              Enviar un correo
            </Button>
          </div>

          <p className={styles.responseTime}>
            <Icon name="clock" size={14} className={styles.responseIcon} />
            Respondemos dentro del siguiente día hábil
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

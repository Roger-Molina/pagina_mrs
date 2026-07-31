import { Container } from "../../ui/Container/Container";
import { Section } from "../../ui/Section/Section";
import { headingId } from "../../../lib/ids";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Reveal } from "../../ui/Reveal/Reveal";
import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { ContactForm } from "./ContactForm";
import { mailtoUrl, site, whatsappUrl } from "../../../data/site";
import styles from "./Contact.module.css";

interface Channel {
  icon: IconName;
  label: string;
  value: string;
  href: string;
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
    icon: "linkedin",
    label: "LinkedIn",
    value: "Devs MRS",
    href: site.contact.linkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contacto" divided>
      <Container>
        <Reveal>
          <SectionHeading
            id={headingId("contacto")}
            eyebrow="Contacto"
            title="Conversemos sobre sus datos"
            description="La primera conversación no cuesta nada y suele aclarar bastante. Cuéntenos qué necesita y le decimos con franqueza si podemos ayudarle."
          />
        </Reveal>

        <div className={styles.layout}>
          <Reveal delay={80} className={styles.aside}>
            <div className={styles.channels}>
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className={styles.channel}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : null)}
                >
                  <span className={styles.channelIcon}>
                    <Icon name={channel.icon} size={19} />
                  </span>
                  <span>
                    <span className={styles.channelLabel}>{channel.label}</span>
                    <span className={styles.channelValue}>{channel.value}</span>
                  </span>
                  <Icon name="arrowUpRight" size={16} className={styles.channelArrow} />
                </a>
              ))}

              <div className={styles.channel}>
                <span className={styles.channelIcon}>
                  <Icon name="pin" size={19} />
                </span>
                <span>
                  <span className={styles.channelLabel}>Ubicación</span>
                  <span className={styles.channelValue}>{site.location}</span>
                </span>
              </div>
            </div>

            <p className={styles.responseTime}>
              <Icon name="clock" size={16} className={styles.responseIcon} />
              <span>
                Respondemos dentro del siguiente día hábil. {site.coverage} y trabajamos también
                de forma remota.
              </span>
            </p>
          </Reveal>

          <Reveal delay={140}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

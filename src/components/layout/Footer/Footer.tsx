import { Container } from "../../ui/Container/Container";
import { Icon } from "../../icons";
import { Logo } from "../Logo/Logo";
import { services } from "../../../data/services";
import { mailtoUrl, navLinks, site, whatsappUrl } from "../../../data/site";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo size={34} />
            <p className={styles.about}>
              {site.legalName} — {site.description}
            </p>
            <p className={styles.about}>
              {site.location} · {site.coverage}
            </p>
          </div>

          <div className={styles.columns}>
            <nav aria-labelledby="footer-secciones">
              <h2 id="footer-secciones" className={styles.columnTitle}>
                Secciones
              </h2>
              <ul className={styles.list}>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} className={styles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contacto" className={styles.link}>
                    Contacto
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-labelledby="footer-servicios">
              <h2 id="footer-servicios" className={styles.columnTitle}>
                Servicios
              </h2>
              <ul className={styles.list}>
                {services.map((service) => (
                  <li key={service.id}>
                    <a href="#servicios" className={styles.link}>
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={styles.columnTitle}>Contacto</h2>
              <ul className={styles.list}>
                <li>
                  <a href={mailtoUrl} className={styles.link}>
                    <Icon name="mail" size={15} />
                    {site.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={15} />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={site.contact.linkedin}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="linkedin" size={15} />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.legalName}. Todos los derechos reservados.
          </p>
          <p className={styles.madeIn}>
            <Icon name="pin" size={13} />
            Hecho en Tegucigalpa
          </p>
        </div>
      </Container>
    </footer>
  );
}

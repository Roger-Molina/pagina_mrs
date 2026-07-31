import { useEffect, useState } from "react";
import { Container } from "../../ui/Container/Container";
import { Button } from "../../ui/Button/Button";
import { Icon } from "../../icons";
import { Logo } from "../Logo/Logo";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { navLinks } from "../../../data/site";
import { useScrolled } from "../../../hooks/useScrolled";
import { useScrollSpy } from "../../../hooks/useScrollSpy";
import type { Theme } from "../../../hooks/useTheme";
import styles from "./Header.module.css";

// Constante a nivel de módulo: evita recrear el arreglo en cada render.
const sectionIds = [...navLinks.map((link) => link.id), "contacto"];

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrolled();
  const activeId = useScrollSpy(sectionIds);

  // Bloquea el desplazamiento del fondo y permite cerrar con Escape.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={[styles.header, isScrolled && styles.scrolled].filter(Boolean).join(" ")}>
        <Container className={styles.inner}>
          <Logo />

          <nav className={styles.nav} aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={[styles.navLink, activeId === link.id && styles.navLinkActive]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={activeId === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <div className={styles.desktopCta}>
              <Button href="#contacto" size="sm" iconEnd="arrowRight">
                Agenda una consulta
              </Button>
            </div>

            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movil"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              <Icon name={isMenuOpen ? "close" : "menu"} size={19} />
            </button>
          </div>
        </Container>
      </header>

      {isMenuOpen ? (
        <>
          <div
            className={styles.scrim}
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <div id="menu-movil" className={styles.panel}>
            <nav className={styles.panelNav} aria-label="Navegación principal">
              {navLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={styles.panelLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                  <span className={styles.panelLinkIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </nav>
            <Button href="#contacto" block iconEnd="arrowRight" onClick={() => setIsMenuOpen(false)}>
              Agenda una consulta
            </Button>
          </div>
        </>
      ) : null}
    </>
  );
}

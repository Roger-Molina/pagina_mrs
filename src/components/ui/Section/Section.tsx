import type { ReactNode } from "react";
import { headingId } from "../../../lib/ids";
import styles from "./Section.module.css";

interface SectionProps {
  /** Ancla usada por el menú de navegación. */
  id: string;
  children: ReactNode;
  /** Fondo levemente teñido para alternar con la sección anterior. */
  tinted?: boolean;
  /** Línea divisoria en el borde superior. */
  divided?: boolean;
  /** Título accesible cuando la sección no muestra encabezado visible. */
  ariaLabel?: string;
  className?: string;
}

/** Envoltura de sección: ritmo vertical, ancla y fondo consistentes. */
export function Section({
  id,
  children,
  tinted = false,
  divided = false,
  ariaLabel,
  className,
}: SectionProps) {
  const classes = [styles.section, tinted && styles.tinted, divided && styles.divided, className]
    .filter(Boolean)
    .join(" ");

  // Se usa el encabezado visible como etiqueta, salvo que se indique otra.
  const label = ariaLabel
    ? { "aria-label": ariaLabel }
    : { "aria-labelledby": headingId(id) };

  return (
    <section id={id} className={classes} {...label}>
      {children}
    </section>
  );
}

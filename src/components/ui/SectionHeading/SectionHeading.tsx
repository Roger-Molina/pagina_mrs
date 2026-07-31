import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  /** Debe ser headingId(idDeLaSeccion) para que el aria-labelledby funcione. */
  id: string;
  /** Etiqueta corta sobre el título. */
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  centered?: boolean;
}

/** Encabezado estándar de sección: etiqueta, título y bajada. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <header className={[styles.wrap, centered && styles.centered].filter(Boolean).join(" ")}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}

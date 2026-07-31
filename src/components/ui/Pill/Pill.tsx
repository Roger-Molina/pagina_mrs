import type { ReactNode } from "react";
import styles from "./Pill.module.css";

interface PillProps {
  children: ReactNode;
  /** Muestra un punto latiendo al inicio (estado, disponibilidad). */
  withDot?: boolean;
  className?: string;
}

/** Etiqueta pequeña sobre vidrio, para estados y metadatos. */
export function Pill({ children, withDot = false, className }: PillProps) {
  return (
    <span className={[styles.pill, className].filter(Boolean).join(" ")}>
      {withDot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

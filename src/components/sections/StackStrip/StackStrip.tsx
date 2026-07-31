import type { CSSProperties } from "react";
import { stack } from "../../../data/stack";
import styles from "./StackStrip.module.css";

/** Segundos de animación por tecnología: fija el ritmo de la cinta. */
const SECONDS_PER_ITEM = 2.2;

/**
 * Cinta de tecnologías en desplazamiento continuo e ininterrumpido.
 *
 * Se renderizan dos grupos idénticos: cuando el primero termina de
 * salir por la izquierda, el segundo ya ocupa su lugar, de modo que
 * la animación reinicia sin corte visible. La copia queda oculta
 * para lectores de pantalla, que solo leen la lista una vez.
 */
export function StackStrip() {
  const items = stack.map((item) => (
    <li key={item.label} className={styles.item}>
      <span className={styles.itemLabel}>{item.label}</span>
      <span className={styles.itemCategory}>{item.category}</span>
    </li>
  ));

  // La duración crece con la lista para mantener una velocidad constante.
  const trackStyle = {
    "--marquee-duration": `${(stack.length * SECONDS_PER_ITEM).toFixed(1)}s`,
  } as CSSProperties;

  return (
    <div className={styles.strip}>
      <p className={styles.label}>Trabajamos con</p>

      <div className={styles.viewport}>
        <div className={styles.track} style={trackStyle}>
          <ul className={styles.group}>{items}</ul>
          <ul className={`${styles.group} ${styles.groupClone}`} aria-hidden="true">
            {items}
          </ul>
        </div>
      </div>
    </div>
  );
}

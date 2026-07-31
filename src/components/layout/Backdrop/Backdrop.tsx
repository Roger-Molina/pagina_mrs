import styles from "./Backdrop.module.css";

/**
 * Ambiente visual del sitio: rejilla, auroras de marca y grano.
 * Puramente decorativo — se oculta a las tecnologías asistivas.
 */
export function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={`${styles.aurora} ${styles.auroraTeal}`} />
      <div className={`${styles.aurora} ${styles.auroraIndigo}`} />
      <div className={`${styles.aurora} ${styles.auroraViolet}`} />
      <div className={styles.grid} />
      <div className={styles.noise} />
    </div>
  );
}

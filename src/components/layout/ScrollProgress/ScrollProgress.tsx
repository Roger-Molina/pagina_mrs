import { useScrollProgress } from "../../../hooks/useScrollProgress";
import styles from "./ScrollProgress.module.css";

/** Barra superior que indica el avance de lectura de la página. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className={styles.track} aria-hidden="true">
      <div className={styles.bar} style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

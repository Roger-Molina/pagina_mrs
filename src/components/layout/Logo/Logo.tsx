import { LogoMark } from "../../icons";
import { site } from "../../../data/site";
import styles from "./Logo.module.css";

interface LogoProps {
  size?: number;
  /** Oculta el texto y deja solo la marca (útil en espacios estrechos). */
  markOnly?: boolean;
}

/** Firma de la marca: monograma + logotipo. Enlaza al inicio de la página. */
export function Logo({ size = 32, markOnly = false }: LogoProps) {
  return (
    <a href="#inicio" className={styles.logo} aria-label={`${site.name} — ir al inicio`}>
      <LogoMark size={size} className={styles.mark} />
      {markOnly ? null : (
        <span className={styles.wordmark}>
          Devs <span className={styles.accent}>MRS</span>
        </span>
      )}
    </a>
  );
}

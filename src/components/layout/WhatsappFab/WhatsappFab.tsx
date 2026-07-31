import { Icon } from "../../icons";
import { whatsappUrl } from "../../../data/site";
import { useScrolled } from "../../../hooks/useScrolled";
import styles from "./WhatsappFab.module.css";

/**
 * Acceso permanente a WhatsApp: el canal que más convierte en la región.
 * Aparece cuando el visitante empieza a desplazarse para no tapar el hero.
 */
export function WhatsappFab() {
  const isVisible = useScrolled(320);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={[styles.fab, !isVisible && styles.hidden].filter(Boolean).join(" ")}
      aria-label="Escribir por WhatsApp"
      tabIndex={isVisible ? undefined : -1}
    >
      <Icon name="whatsapp" size={22} className={styles.icon} />
      <span className={styles.label}>Escríbenos</span>
    </a>
  );
}

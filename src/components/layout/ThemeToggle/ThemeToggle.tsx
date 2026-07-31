import { Icon } from "../../icons";
import type { Theme } from "../../../hooks/useTheme";
import styles from "./ThemeToggle.module.css";

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

/** Alterna entre tema claro y oscuro. */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={onToggle}
      aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
      title={isDark ? "Tema claro" : "Tema oscuro"}
    >
      <Icon
        name="sun"
        size={17}
        className={`${styles.icon} ${isDark ? styles.hidden : styles.shown}`}
      />
      <Icon
        name="moon"
        size={17}
        className={`${styles.icon} ${isDark ? styles.shown : styles.hidden}`}
      />
    </button>
  );
}

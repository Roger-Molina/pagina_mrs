import type { ElementType, ReactNode } from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  /** Ancho reducido, para bloques de texto largo. */
  narrow?: boolean;
  as?: ElementType;
  className?: string;
}

/** Centra el contenido y aplica el margen lateral estándar del sitio. */
export function Container({
  children,
  narrow = false,
  as: Tag = "div",
  className,
}: ContainerProps) {
  const classes = [styles.container, narrow && styles.narrow, className]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classes}>{children}</Tag>;
}

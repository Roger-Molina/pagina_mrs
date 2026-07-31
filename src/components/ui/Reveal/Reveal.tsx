import type { CSSProperties, ElementType, ReactNode } from "react";
import { useRevealProps } from "../../../hooks/useReveal";

interface RevealProps {
  children: ReactNode;
  /** Retraso en ms para escalonar la aparición de varios elementos. */
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

/**
 * Aparición suave al entrar en pantalla.
 * Envuelve cualquier bloque; acepta className propia para no
 * necesitar un elemento extra en el layout.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
  style,
}: RevealProps) {
  const revealProps = useRevealProps<HTMLDivElement>(delay);

  return (
    <Tag
      ref={revealProps.ref}
      className={[revealProps.className, className].filter(Boolean).join(" ")}
      style={{ ...revealProps.style, ...style }}
    >
      {children}
    </Tag>
  );
}

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import revealStyles from "../styles/reveal.module.css";

/**
 * Revela un elemento la primera vez que entra en el viewport.
 * Si el usuario pidió menos movimiento, aparece visible de inmediato.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

/**
 * Versión lista para aplicar: devuelve ref, clase y estilo para
 * animar directamente el elemento, sin envoltorios que alteren el
 * layout (útil dentro de listas y rejillas).
 */
export function useRevealProps<T extends HTMLElement = HTMLDivElement>(delay = 0) {
  const { ref, isVisible } = useReveal<T>();

  return {
    ref,
    className: [revealStyles.reveal, isVisible && revealStyles.visible]
      .filter(Boolean)
      .join(" "),
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}

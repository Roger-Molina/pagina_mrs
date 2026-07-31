import { useEffect, useRef, useState } from "react";

/**
 * Progreso de 0 a 1 con el que un elemento cruza la "línea de lectura"
 * del viewport. Sirve para animar recorridos ligados al scroll, como la
 * línea de tiempo del proceso.
 *
 * @param readingLine Posición de la línea, de 0 (arriba) a 1 (abajo).
 */
export function useElementScrollProgress<T extends HTMLElement = HTMLDivElement>(
  readingLine = 0.62,
) {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      if (bounds.height === 0) return;

      const line = window.innerHeight * readingLine;
      const raw = (line - bounds.top) / bounds.height;
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [readingLine]);

  return { ref, progress };
}

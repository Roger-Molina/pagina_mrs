import { useEffect, useState } from "react";

/**
 * Devuelve el id de la sección visible en pantalla para marcar el
 * enlace activo del menú. Usa la sección cuyo borde superior está
 * más cerca de la línea de lectura (un tercio de la pantalla).
 */
export function useScrollSpy(sectionIds: string[], offset = 0.34) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * offset;
      let current: string | null = null;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= line) current = id;
      }

      // Al final de la página, marca siempre la última sección.
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) current = sectionIds.at(-1) ?? current;

      setActiveId(current);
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
  }, [sectionIds, offset]);

  return activeId;
}

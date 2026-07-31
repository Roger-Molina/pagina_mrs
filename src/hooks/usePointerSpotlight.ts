import { useCallback } from "react";
import type { PointerEvent } from "react";

/**
 * Escribe la posición del cursor en variables CSS (--pointer-x / --pointer-y)
 * del elemento apuntado, para que el CSS dibuje un reflejo que sigue al mouse.
 * Se ignora en dispositivos táctiles (donde no hay puntero fino).
 */
export function usePointerSpotlight<T extends HTMLElement>() {
  return useCallback((event: PointerEvent<T>) => {
    if (event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    target.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    target.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }, []);
}

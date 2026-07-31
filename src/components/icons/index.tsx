import { useId } from "react";
import type { ReactNode, SVGProps } from "react";

/* ============================================================
   Set de iconos propio: SVG en línea, trazo de 1.6, rejilla 24.
   Sin librerías externas — cero peso adicional y control total.
   ============================================================ */

const shapes: Record<string, ReactNode> = {
  /* ── Servicios ─────────────────────────────────────────── */
  chart: (
    <>
      <path d="M3.5 3v16A2 2 0 0 0 5.5 21H21" />
      <path d="m7.5 15 3.5-4.2 3 2.6L20.5 6" />
      <circle cx="7.5" cy="15" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14" cy="13.4" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="20.5" cy="6" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  brain: (
    <>
      <circle cx="12" cy="5.6" r="2.6" />
      <circle cx="5.8" cy="17.4" r="2.6" />
      <circle cx="18.2" cy="17.4" r="2.6" />
      <path d="m10.6 7.9-3.4 7.2" />
      <path d="m13.4 7.9 3.4 7.2" />
      <path d="M8.4 17.4h7.2" />
    </>
  ),
  layers: (
    <>
      <path d="M12 2.8 2.9 7.4 12 12l9.1-4.6L12 2.8Z" />
      <path d="m2.9 12.2 9.1 4.6 9.1-4.6" />
      <path d="m2.9 16.8 9.1 4.6 9.1-4.6" />
    </>
  ),
  code: (
    <>
      <path d="m8.8 8-4.6 4 4.6 4" />
      <path d="m15.2 8 4.6 4-4.6 4" />
      <path d="m13.4 4.6-2.8 14.8" />
    </>
  ),
  bolt: <path d="M13.4 2.6 4.8 13.6h5.9l-.9 7.8 8.4-11.2h-6l1.2-7.6Z" />,
  users: (
    <>
      <circle cx="9.6" cy="7.6" r="3.4" />
      <path d="M3.6 19.6v-1.2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1.2" />
      <path d="M15.6 4.6a3.4 3.4 0 0 1 0 6.2" />
      <path d="M17.4 14.6a4 4 0 0 1 3 3.8v1.2" />
    </>
  ),

  /* ── Ventajas ──────────────────────────────────────────── */
  target: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M3.2 12h17.6" />
      <path d="M12 3.2c2.4 2.4 3.8 5.5 3.8 8.8S14.4 18.4 12 20.8c-2.4-2.4-3.8-5.5-3.8-8.8S9.6 5.6 12 3.2Z" />
    </>
  ),
  sliders: (
    <>
      <path d="M3.6 7.4h9.6" />
      <path d="M17.8 7.4h2.6" />
      <circle cx="15.5" cy="7.4" r="2.3" />
      <path d="M3.6 16.6h3.1" />
      <path d="M11.3 16.6h9.1" />
      <circle cx="9" cy="16.6" r="2.3" />
    </>
  ),
  route: (
    <>
      <circle cx="5.6" cy="5.6" r="2.6" />
      <circle cx="18.4" cy="18.4" r="2.6" />
      <path d="M5.6 8.2v5.6a4 4 0 0 0 4 4h6.2" strokeDasharray="0.1 3.4" strokeLinecap="round" />
    </>
  ),

  /* ── Interfaz ──────────────────────────────────────────── */
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13.2 6.2 5.8 5.8-5.8 5.8" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.6 7H17v8.4" />
    </>
  ),
  check: <path d="m4.8 12.6 4.8 4.8 9.6-10.8" />,
  menu: (
    <>
      <path d="M3.6 7h16.8" />
      <path d="M3.6 12h16.8" />
      <path d="M3.6 17h16.8" />
    </>
  ),
  close: (
    <>
      <path d="M5.4 5.4l13.2 13.2" />
      <path d="M18.6 5.4L5.4 18.6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
    </>
  ),
  moon: <path d="M20.4 14.8A8.8 8.8 0 1 1 9.2 3.6a6.9 6.9 0 0 0 11.2 11.2Z" />,
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.6" />
      <path d="m4.4 7.6 6.3 4.6a2.2 2.2 0 0 0 2.6 0l6.3-4.6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.4c4.2-4.6 6.3-8 6.3-10.4a6.3 6.3 0 1 0-12.6 0c0 2.4 2.1 5.8 6.3 10.4Z" />
      <circle cx="12" cy="10.6" r="2.4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M21 11.7a8.7 8.7 0 0 1-12.9 7.6L3.4 20.6l1.4-4.6A8.7 8.7 0 1 1 21 11.7Z" />
      <path d="M9.1 9.2c0 3.1 2.6 5.7 5.7 5.7l1-1.4-2-1-.8.8a5.6 5.6 0 0 1-1.8-1.8l.8-.8-1-2-1.4 1a1 1 0 0 0-.5.9Z" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3.4" />
      <path d="M7.6 10.6V17" />
      <circle cx="7.6" cy="7.4" r="1.1" fill="currentColor" stroke="none" />
      <path d="M11.6 17v-6.4" />
      <path d="M11.6 13.6a2.7 2.7 0 0 1 5.4 0V17" />
    </>
  ),
  spark: (
    <>
      <path d="M11.4 3.2l1.7 4.6 4.6 1.7-4.6 1.7-1.7 4.6-1.7-4.6L5.1 9.5l4.6-1.7 1.7-4.6Z" />
      <path d="M18.2 15.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 21.2c4.4-2 6.6-5.1 6.6-9.2V5.6L12 3.2 5.4 5.6V12c0 4.1 2.2 7.2 6.6 9.2Z" />
      <path d="m9.2 12 2 2 3.6-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.2V12l3.4 2.2" />
    </>
  ),
};

export type IconName = keyof typeof shapes;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number | string;
}

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {shapes[name]}
    </svg>
  );
}

/* ============================================================
   Marca: monograma de barras ascendentes dentro de un marco.
   Lee como crecimiento y como dato — el núcleo del negocio.
   ============================================================ */

export function LogoMark({ size = 34, ...rest }: SVGProps<SVGSVGElement> & { size?: number }) {
  // useId evita colisiones de id cuando la marca se repite en la página.
  const gradientId = `logo-gradient-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 34 34"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="30" x2="30" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--brand-teal)" />
          <stop offset="55%" stopColor="var(--brand-indigo)" />
          <stop offset="100%" stopColor="var(--brand-violet)" />
        </linearGradient>
      </defs>
      <rect
        x="1.1"
        y="1.1"
        width="31.8"
        height="31.8"
        rx="10"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.7"
        opacity="0.55"
      />
      <rect x="9" y="18.4" width="3.1" height="7" rx="1.55" fill={`url(#${gradientId})`} />
      <rect x="15.45" y="13.2" width="3.1" height="12.2" rx="1.55" fill={`url(#${gradientId})`} />
      <rect x="21.9" y="8.6" width="3.1" height="16.8" rx="1.55" fill={`url(#${gradientId})`} />
    </svg>
  );
}

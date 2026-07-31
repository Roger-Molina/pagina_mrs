import type { IconName } from "../components/icons";

export interface NavLink {
  /** id de la sección a la que apunta (sin #) */
  id: string;
  label: string;
}

export interface Service {
  id: string;
  /** Numeración mostrada en la tarjeta: "01", "02"… */
  index: string;
  icon: IconName;
  title: string;
  description: string;
  /** Entregables concretos; refuerzan la credibilidad de cada servicio. */
  deliverables: string[];
  /** La tarjeta destacada ocupa dos columnas en escritorio. */
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  index: string;
  title: string;
  description: string;
  /** Etiqueta corta a la derecha del paso: duración, costo, etc. */
  meta: string;
}

export interface Advantage {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  /** Iniciales para el monograma; si se omite se calculan del nombre. */
  initials: string;
  role: string;
  focus: string;
  linkedin?: string;
}

export interface StackItem {
  label: string;
  category: string;
}

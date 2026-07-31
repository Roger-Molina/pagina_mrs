import type { ProcessStep } from "../lib/types";

/** Cómo trabajamos: reduce la incertidumbre de contratar consultoría. */
export const processSteps: ProcessStep[] = [
  {
    id: "diagnostico",
    index: "01",
    title: "Diagnóstico",
    description:
      "Escuchamos el problema y revisamos sus datos y sistemas actuales para entender dónde está la oportunidad real.",
    meta: "Sin costo",
  },
  {
    id: "propuesta",
    index: "02",
    title: "Propuesta",
    description:
      "Definimos alcance, entregables, plazos e inversión por escrito. Usted sabe qué recibe y cuándo antes de empezar.",
    meta: "Sin sorpresas",
  },
  {
    id: "implementacion",
    index: "03",
    title: "Implementación",
    description:
      "Trabajamos en ciclos cortos con entregas parciales que usted ve funcionando, no en una caja negra de meses.",
    meta: "Entregas por ciclo",
  },
  {
    id: "acompanamiento",
    index: "04",
    title: "Acompañamiento",
    description:
      "Capacitamos a su equipo y damos soporte para que la solución siga generando valor cuando nos vamos.",
    meta: "Continuo",
  },
];

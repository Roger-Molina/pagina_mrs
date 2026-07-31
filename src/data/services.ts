import type { Service } from "../lib/types";

/** Las seis líneas de servicio derivadas del objeto social de la sociedad. */
export const services: Service[] = [
  {
    id: "bi",
    index: "01",
    icon: "chart",
    title: "Inteligencia de negocios",
    description:
      "Dashboards e indicadores que muestran cómo va su negocio hoy, no el mes pasado. Deje atrás los reportes manuales y tome decisiones con información en la que puede confiar.",
    deliverables: [
      "Tableros ejecutivos y operativos",
      "Definición de KPI e indicadores",
      "Automatización de la reportería",
    ],
    featured: true,
  },
  {
    id: "ciencia-datos",
    index: "02",
    icon: "brain",
    title: "Ciencia de datos y análisis predictivo",
    description:
      "Modelos que anticipan demanda, detectan patrones y responden preguntas que sus reportes actuales no alcanzan a responder.",
    deliverables: [
      "Pronósticos de demanda y ventas",
      "Segmentación de clientes",
      "Detección de anomalías",
    ],
  },
  {
    id: "arquitectura",
    index: "03",
    icon: "layers",
    title: "Arquitectura de datos",
    description:
      "Diseñamos, optimizamos y mantenemos la infraestructura que ordena sus datos para que todo lo demás sea posible.",
    deliverables: [
      "Modelado y data warehouse",
      "Integraciones y flujos ETL/ELT",
      "Optimización de rendimiento y costo",
    ],
  },
  {
    id: "desarrollo",
    index: "04",
    icon: "code",
    title: "Desarrollo de aplicaciones",
    description:
      "Aplicaciones web y móviles hechas a la medida de su operación: desde sistemas internos hasta productos para sus clientes.",
    deliverables: [
      "Aplicaciones web y móviles",
      "Portales e intranets",
      "Integración con sus sistemas actuales",
    ],
  },
  {
    id: "automatizacion",
    index: "05",
    icon: "bolt",
    title: "Automatización de procesos",
    description:
      "Eliminamos el trabajo manual repetitivo: reportes que se generan solos, sistemas que se hablan entre sí y alertas que llegan a tiempo.",
    deliverables: [
      "Procesos programados y sin intervención",
      "Alertas y notificaciones automáticas",
      "Conexión entre plataformas",
    ],
  },
  {
    id: "equipos",
    index: "06",
    icon: "users",
    title: "Equipos de datos como servicio",
    description:
      "Capacitamos a su equipo interno o lo tercerizamos por completo: personal calificado, administración del proyecto y operación continua, sin que usted tenga que contratar.",
    deliverables: [
      "Auditoría de capacidades del equipo",
      "Capacitación técnica a la medida",
      "Tercerización parcial o total del área",
    ],
  },
];

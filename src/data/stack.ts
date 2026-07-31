import type { StackItem } from "../lib/types";

/**
 * Tecnologías que dominamos: credibilidad técnica inmediata.
 * Se muestran en una cinta de desplazamiento continuo, así que el
 * orden mezcla categorías a propósito para dar variedad visual.
 *
 * Agregar o quitar elementos no requiere tocar el componente: la
 * velocidad de la cinta se calcula a partir de la cantidad de items.
 */
export const stack: StackItem[] = [
  { label: "Power BI", category: "Visualización" },
  { label: "Microsoft Fabric", category: "Plataforma de datos" },
  { label: "Python", category: "Analítica" },
  { label: "SQL Server", category: "Bases de datos" },
  { label: "Azure", category: "Servicios en la nube" },
  { label: "React", category: "Aplicaciones web" },
  { label: "PySpark", category: "Procesamiento" },
  { label: "AWS", category: "Servicios en la nube" },
  { label: "NestJS", category: "Backend" },
  { label: "Databricks", category: "Lakehouse" },
  { label: "PostgreSQL", category: "Bases de datos" },
  { label: "Angular", category: "Aplicaciones web" },
  { label: "Linux", category: "Servidores" },
  { label: "Flask", category: "APIs y servicios" },
  { label: "Node.js", category: "Backend" },
  { label: "Docker", category: "Contenedores" },
];

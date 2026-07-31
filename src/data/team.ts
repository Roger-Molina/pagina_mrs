import type { TeamMember } from "../lib/types";

/**
 * Socios fundadores.
 * Solo información profesional pública: nunca datos personales
 * (identidad, domicilio) que aparecen en la escritura de constitución.
 * Los cargos son propuestos — ajustar según acuerdo de los socios.
 */
export const team: TeamMember[] = [
  {
    id: "oscar-salinas",
    name: "Oscar Mauricio Salinas Aguirre",
    initials: "OS",
    role: "Gerente General",
    focus: "Estrategia de datos y dirección de proyectos",
    linkedin: "https://www.linkedin.com/in/oscar-salinas-0a5b99239/",
  },
  {
    id: "roger-molina",
    name: "Roger Alfredo Molina Villanueva",
    initials: "RM",
    role: "Socio fundador",
    focus: "Desarrollo de software y automatización",
    linkedin: "https://www.linkedin.com/in/roger-molina/",
  },
  {
    id: "mario-barahona",
    name: "Mario Raúl Barahona Cruz",
    initials: "MB",
    role: "Socio fundador",
    focus: "Arquitectura de datos e inteligencia de negocios",
    linkedin: "https://www.linkedin.com/in/mario-barahona-12b81898/",
  },
];

export const about = {
  intro:
    "Devs MRS nace en Tegucigalpa, fundada por dos ingenieros y un licenciado en matemáticas con experiencia en datos, software y tecnología, convencidos de que las empresas de la región pueden competir con información de primer nivel.",
  mission:
    "Ayudar a las empresas a tomar mejores decisiones mediante datos, tecnología y talento.",
  vision:
    "Ser la firma de referencia en inteligencia de negocios en Centroamérica.",
} as const;

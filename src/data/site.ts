import type { NavLink } from "../lib/types";

/**
 * Configuración global del sitio.
 * Editar aquí los datos de contacto antes de publicar.
 */
export const site = {
  name: "Devs MRS",
  legalName: "Devs MRS S. de R.L.",
  tagline: "Inteligencia de negocios y desarrollo de software",
  description:
    "Firma hondureña de consultoría en inteligencia de negocios, ciencia de datos y desarrollo de software a la medida.",
  location: "Tegucigalpa, Honduras",
  coverage: "Atendemos a toda Centroamérica",
  foundedYear: 2026,

  contact: {
    email: "devs.mrs@outlook.com",
    /** Formato internacional sin signos, para el enlace de wa.me */
    whatsapp: "50496009080",
    whatsappDisplay: "+504 9600-9080",
    linkedin: "https://www.linkedin.com/company/devs-mrs",
  },

  /**
   * Endpoint del formulario de contacto (Formspree, Getform, Web3Forms…).
   * Si queda vacío, el formulario abre el cliente de correo del visitante
   * con el mensaje ya redactado. Ver README.
   */
  // Se declara como string para poder rellenarlo sin tocar los tipos.
  formEndpoint: "" as string,
} as const;

export const navLinks: NavLink[] = [
  { id: "servicios", label: "Servicios" },
  { id: "proceso", label: "Proceso" },
  { id: "ventajas", label: "Por qué nosotros" },
  { id: "nosotros", label: "Nosotros" },
];

/** Mensaje precargado al abrir WhatsApp. */
export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Hola Devs MRS, me interesa conversar sobre un proyecto de datos.",
)}`;

export const mailtoUrl = `mailto:${site.contact.email}`;

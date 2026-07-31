/**
 * Id del encabezado de una sección.
 * Mantiene sincronizados el aria-labelledby de <Section> y el id
 * que renderiza <SectionHeading>: una sola fuente para ambos.
 */
export const headingId = (sectionId: string) => `${sectionId}-titulo`;

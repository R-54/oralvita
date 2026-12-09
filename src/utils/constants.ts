/** Page sections linked from the navbar and footer. `id` matches each section's element id. */
export const navLinks = [
  { id: "inicio", label: "Inicio" },
  { id: "primeros-pasos", label: "Primeros pasos" },
  { id: "odontologia", label: "Odontología" },
  { id: "nutricion", label: "Nutrición" },
  { id: "contacto", label: "Contacto" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];

export const contact = {
  phone: { label: "+52 722 533 4603", href: "tel:+527225334603" },
  email: { label: "info@oralvita.com", href: "mailto:info@oralvita.com" },
  address: "Toluca, Estado de México",
  hours: "Lunes a Sábado, 9:00 AM – 8:00 PM",
} as const;

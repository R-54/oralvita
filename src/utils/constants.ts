/** Page sections linked from the navbar and footer. `id` matches each section's element id. */
export const navLinks = [
  { id: "inicio", label: "Inicio" },
  { id: "primeros-pasos", label: "Primeros pasos" },
  { id: "odontologia", label: "Odontología" },
  { id: "nutricion", label: "Nutrición" },
  { id: "especialistas", label: "Especialistas" },
  { id: "contacto", label: "Contacto" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];

export const contact = {
  phone: { label: "+52 722 533 4603", href: "tel:+527225334603" },
  /** WhatsApp number in international format, digits only (for wa.me links). */
  whatsapp: "527225334603",
  email: { label: "info@oralvita.com", href: "mailto:info@oralvita.com" },
  instagram: {
    label: "@oralvita.salud",
    href: "https://www.instagram.com/oralvita.salud?bqrl=YmZxem5rYTRremJx",
  },
  address:
    "C. Doctor Velasco 181, Doctores, Cuauhtemoc, 06720, Ciudad de México, CDMX",
  hours: "Lunes a Sábado, 10:00 AM – 2:00 PM y 3:00 PM – 7:00 PM",
} as const;

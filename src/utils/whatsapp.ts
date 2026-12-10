import { type AppointmentRequest } from "./chatProtocol";
import { contact } from "./constants";

/** wa.me link that opens a chat with the clinic, with the appointment request prefilled. */
export function buildWhatsAppLink({ name, reason, preferredTime }: AppointmentRequest) {
  const text = [
    "Hola, Oralvita. Me gustaría agendar una cita.",
    `Nombre: ${name}`,
    `Motivo: ${reason}`,
    `Horario preferido: ${preferredTime}`,
  ].join("\n");
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

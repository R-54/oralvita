import { type ReactNode, useState } from "react";

import { buttonClass } from "../../components/Button/buttonStyles";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "../../components/Icons/Icons";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { contact } from "../../utils/constants";

const MAP_URL =
  "https://www.google.com/maps?q=Toluca,+Estado+de+M%C3%A9xico&output=embed";

const contactInfo: { icon: ReactNode; label: string; href?: string }[] = [
  { icon: <PhoneIcon />, ...contact.phone },
  { icon: <MailIcon />, ...contact.email },
  { icon: <MapPinIcon />, label: contact.address },
  { icon: <ClockIcon />, label: contact.hours },
];

const fieldClass =
  "w-full rounded-[10px] border border-line bg-card px-4 py-3 text-ink placeholder:text-muted/80 focus:border-primary focus:outline-3 focus:outline-focus/40";

export default function ContactSection() {
  const [sentTo, setSentTo] = useState<string | null>(null);

  // TODO: send the message to a backend / email service.
  function handleSubmit(formData: FormData) {
    const name = formData.get("name");
    setSentTo(typeof name === "string" ? name.trim() : "");
  }

  return (
    <section
      id="contacto"
      className="bg-surface py-12 sm:py-16 lg:py-20"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader id="contact-title" title="Contacto & Ubicación" />

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-12">
          {/* React 19 form action: the form resets itself after submit */}
          <form action={handleSubmit} className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Nombre completo</span>
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Nombre completo"
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className="sr-only">Teléfono</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="Teléfono"
                className={fieldClass}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="sr-only">Mensaje</span>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Mensaje"
                className={`${fieldClass} resize-y`}
              />
            </label>
            <button type="submit" className={buttonClass("primary", "sm:col-span-2")}>
              Enviar Mensaje
            </button>
            <p role="status" className="text-sm font-medium text-primary sm:col-span-2">
              {sentTo !== null &&
                `¡Gracias${sentTo ? `, ${sentTo}` : ""}! Te contactaremos muy pronto.`}
            </p>
          </form>

          <div className="grid items-center gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <ul className="space-y-4">
              {contactInfo.map(({ icon, label, href }) => (
                <li key={label} className="flex items-center gap-3 text-sm sm:text-base">
                  <span className="text-primary [&>svg]:size-5">{icon}</span>
                  {href ? (
                    <a href={href} className="underline-offset-4 hover:underline">
                      {label}
                    </a>
                  ) : (
                    label
                  )}
                </li>
              ))}
            </ul>

            <iframe
              title="Ubicación de Oralvita en Toluca, Estado de México"
              src={MAP_URL}
              className="aspect-4/3 w-full rounded-xl border border-line shadow-sm"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              // Google Maps needs scripts + same-origin to render; the source is trusted
              // eslint-disable-next-line react-dom/no-unsafe-iframe-sandbox
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

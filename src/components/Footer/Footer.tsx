import { contact, navLinks } from "../../utils/constants";
import {
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../Icons/Icons";
import Logo from "../Logo/Logo";

const headingClass =
  "mb-4 text-xs font-semibold tracking-[0.12em] text-on-dark uppercase";
const linkClass =
  "underline-offset-4 transition-colors hover:text-on-dark hover:underline";
// Computed once at module load so render stays pure
const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-ink text-sm text-on-dark/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <a
            href="#inicio"
            aria-label="Oralvita, ir al inicio"
            className="inline-block"
          >
            <Logo tone="light" className="h-12" />
          </a>
          <p className="mt-4 max-w-xs leading-relaxed">
            Odontología y nutrición unidas en un solo plan para tu sonrisa y tu
            bienestar, en Ciudad de México.
          </p>
        </div>

        <nav aria-label="Secciones">
          <h2 className={headingClass}>Navegación</h2>
          <ul className="space-y-2.5">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Contacto</h2>
          <ul className="space-y-3 [&_svg]:size-4.5 [&_svg]:shrink-0 [&_svg]:text-on-dark/60">
            <li className="flex items-center gap-3">
              <PhoneIcon />
              <a href={contact.phone.href} className={linkClass}>
                {contact.phone.label}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon />
              <a href={contact.email.href} className={linkClass}>
                {contact.email.label}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <InstagramIcon />
              <a
                href={contact.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {contact.instagram.label}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPinIcon />
              {contact.address}
            </li>
            <li className="flex items-center gap-3">
              <ClockIcon />
              {contact.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-on-dark/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-center text-xs text-on-dark/60 sm:px-8">
          © {currentYear} Oralvita · Clínica dental y nutrición. Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  );
}

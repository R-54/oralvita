import { type MouseEvent, useEffect, useState } from "react";

import { navLinks, type SectionId } from "../../utils/constants";
import { buttonClass } from "../Button/buttonStyles";
import { CloseIcon, MenuIcon } from "../Icons/Icons";
import Logo from "../Logo/Logo";

/** Tracks which section is in the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      // A thin band around the middle of the screen decides the active section
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const { id } of navLinks) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}

function scrollToSection(id: SectionId) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Offset for the sticky header comes from `scroll-margin-top` in index.css
  document.getElementById(id)?.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  history.replaceState(null, "", `#${id}`);
}

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  }

  const linkClass = (id: SectionId) =>
    `rounded-lg px-3 font-medium transition-colors ${
      active === id
        ? "bg-primary/10 text-primary"
        : "text-body hover:bg-primary/5 hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={(event) => handleNavigate(event, "inicio")}
          aria-label="Oralvita, ir al inicio"
          className="rounded-lg focus-visible:outline-3 focus-visible:outline-focus"
        >
          <Logo />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => handleNavigate(event, id)}
                  aria-current={active === id ? "true" : undefined}
                  className={`py-2 text-sm ${linkClass(id)}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contacto"
            onClick={(event) => handleNavigate(event, "contacto")}
            className={buttonClass("accent")}
          >
            Agendar cita
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="flex size-11 items-center justify-center rounded-lg text-ink hover:bg-primary/5 focus-visible:outline-3 focus-visible:outline-focus lg:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Principal"
          className="absolute inset-x-0 top-full border-b border-line/60 bg-surface shadow-lg lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => handleNavigate(event, id)}
                  aria-current={active === id ? "true" : undefined}
                  className={`block py-3 text-base ${linkClass(id)}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#contacto"
                onClick={(event) => handleNavigate(event, "contacto")}
                className={buttonClass("accent", "w-full")}
              >
                Agendar cita
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

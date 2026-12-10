import { type TouchEvent, useRef, useState } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "../../components/Icons/Icons";
import Photo from "../../components/Photo/Photo";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { doctorPhotos } from "../../utils/images";

// Ana is in the middle of the list, so the carousel opens centered on her
const doctors = [
  { name: "Carlos Manuel Ortiz Isidro", role: "odontólogo", photo: doctorPhotos.carlosOrtiz },
  { name: "Evelyn Guadalupe Ramírez Segur", role: "odontóloga", photo: doctorPhotos.evelynRamirez },
  { name: "Andrik Yahir Cárdenas Pérez", role: "odontólogo", photo: doctorPhotos.andrikCardenas },
  { name: "Ana Karen Zavala Reyes", role: "odontóloga", photo: doctorPhotos.anaZavala },
  { name: "Caleb Guardado Moreno", role: "nutriólogo", photo: doctorPhotos.calebGuardado },
  { name: "Diana Laura Castillo Mat", role: "odontóloga", photo: doctorPhotos.dianaCastillo },
  { name: "Bryan Alfredo Escamilla Caballero", role: "odontólogo", photo: doctorPhotos.bryanEscamilla },
];

const LAST = doctors.length - 1;
// Minimum horizontal swipe distance, in px, to change doctor on touch screens
const SWIPE_THRESHOLD = 40;

// Frosted, semi-transparent arrows over the carousel, centered on the photos.
// `pointer-fine` shows them only with a mouse/trackpad; touch screens use swipes.
const arrowClass =
  "absolute top-[calc(var(--card-w)*0.625)] z-10 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-card/60 bg-card/40 text-ink shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-card/75 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-0 motion-reduce:transition-none pointer-fine:flex [&>svg]:size-6 [&>svg]:stroke-2";

export default function DoctorsSection() {
  const [active, setActive] = useState(Math.floor(doctors.length / 2));
  const touchStartX = useRef<number | null>(null);

  const goTo = (index: number) => setActive(Math.min(LAST, Math.max(0, index)));

  function handleTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) goTo(active + (delta < 0 ? 1 : -1));
  }

  return (
    <section
      id="especialistas"
      className="overflow-hidden bg-canvas py-12 sm:py-16 lg:py-20"
      aria-labelledby="doctors-title"
    >
      <SectionHeader
        id="doctors-title"
        eyebrow="Nuestro equipo"
        title="Especialistas que cuidan de ti"
        className="px-5 sm:px-8"
      />

      {/* Card width and gap drive both the layout and the track offset */}
      <div
        className="relative mt-8 [--card-w:12rem] [--gap:0.75rem] sm:[--card-w:14rem] lg:mt-12 lg:[--card-w:16rem] lg:[--gap:1.25rem]"
        onTouchStart={(event) => (touchStartX.current = event.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        {/* The track starts at the center of the screen and shifts so the active card is centered */}
        <ul
          className="ml-[50%] flex w-max gap-(--gap) transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            transform: `translateX(calc(-${active} * (var(--card-w) + var(--gap)) - var(--card-w) / 2))`,
          }}
        >
          {doctors.map(({ name, role, photo }, index) => {
            const isActive = index === active;
            return (
              <li
                key={name}
                className={`relative w-(--card-w) text-center transition duration-500 motion-reduce:transition-none ${
                  isActive ? "" : "scale-[0.85] opacity-80 grayscale"
                }`}
              >
                <Photo
                  {...photo}
                  sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 192px"
                  alt={`Retrato de ${name}, ${role} de Oralvita`}
                  className={`aspect-4/5 rounded-3xl ring-1 ring-line/60 ${isActive ? "shadow-lg" : ""}`}
                  // Multiply turns the photos' white studio background into the cream placeholder
                  imgClassName="mix-blend-multiply"
                />
                <h3 className="mt-3 px-1 leading-snug font-medium text-balance text-ink sm:text-lg">
                  {name}
                </h3>

                {/* Stretched button: selects the doctor on click or keyboard focus */}
                <button
                  type="button"
                  aria-label={`Mostrar a ${name}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="absolute inset-0 rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus"
                />
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          aria-label="Especialista anterior"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          className={`${arrowClass} left-4 xl:left-10`}
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          aria-label="Especialista siguiente"
          onClick={() => goTo(active + 1)}
          disabled={active === LAST}
          className={`${arrowClass} right-4 xl:right-10`}
        >
          <ChevronRightIcon />
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-xs px-5 lg:mt-10">
        <div
          className="h-0.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-label="Especialista mostrado"
          aria-valuemin={1}
          aria-valuemax={doctors.length}
          aria-valuenow={active + 1}
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${((active + 1) / doctors.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}

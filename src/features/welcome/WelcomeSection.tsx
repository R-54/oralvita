import { buttonClass } from "../../components/Button/buttonStyles";
import Photo from "../../components/Photo/Photo";
import { welcomeHero } from "../../utils/images";

export default function WelcomeSection() {
  return (
    <section id="inicio" className="bg-surface" aria-labelledby="welcome-title">
      <div className="flex flex-col lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:px-8 lg:py-16 xl:gap-18 xl:py-20">
        {/* 16:9 photo: whole on tablets, cropped to 4:3 on phones and 5:4 on desktop, where
            it renders wider than its box (hence 133vw / 810px). 45% keeps all three in frame. */}
        <Photo
          {...welcomeHero}
          sizes="(min-width: 1024px) 810px, (min-width: 640px) 100vw, 133vw"
          alt="Equipo de odontólogos de Oralvita sonriendo en el consultorio dental"
          priority
          className="aspect-4/3 sm:aspect-video lg:order-2 lg:aspect-5/4 lg:rounded-2xl lg:shadow-photo"
          imgClassName="object-[45%_center]"
        />

        <div className="px-5 pt-7 pb-9 text-center sm:px-8 sm:pt-10 sm:pb-12 lg:order-1 lg:p-0 lg:text-left">
          <p className="mb-2 text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
            Bienvenida
          </p>
          <h1
            id="welcome-title"
            className="mx-auto mb-3.5 max-w-[18ch] font-serif text-[clamp(1.75rem,6.5vw,2.25rem)] leading-[1.15] font-semibold tracking-tight text-balance text-ink lg:ml-0 lg:text-[clamp(2.5rem,3.6vw,3.25rem)]"
          >
            Tu salud y sonrisa integral en Oralvita
          </h1>
          <p className="mx-auto mb-7 max-w-[40ch] text-base leading-relaxed text-pretty lg:ml-0 lg:text-lg">
            Nuestro equipo de dentistas y nutriólogos te acompaña con un plan de
            cuidado integral, diseñado especialmente para ti. Porque una sonrisa
            sana nace de un cuerpo sano.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a className={buttonClass("primary", "sm:min-w-52")} href="#contacto">
              Agendar Valoración
            </a>
            <a className={buttonClass("secondary", "sm:min-w-52")} href="#primeros-pasos">
              Conocer más
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

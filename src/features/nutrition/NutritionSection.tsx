import { buttonClass } from "../../components/Button/buttonStyles";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import { AppleIcon, FamilyIcon, HeartPulseIcon, ScaleIcon } from "../../components/Icons/Icons";
import Photo from "../../components/Photo/Photo";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { nutricion } from "../../utils/images";

const services = [
  {
    icon: <AppleIcon />,
    title: "Planes de alimentación personalizados",
    description: "Menús realistas según tus gustos y tu rutina.",
  },
  {
    icon: <ScaleIcon />,
    title: "Control de peso saludable",
    description: "Resultados sostenibles, sin dietas extremas.",
  },
  {
    icon: <HeartPulseIcon />,
    title: "Diabetes, colesterol e hipertensión",
    description: "Acompañamiento nutricional para tu tratamiento.",
  },
  {
    icon: <FamilyIcon />,
    title: "Hábitos para toda la familia",
    description: "Alimentación sana en cada etapa de la vida.",
  },
];

export default function NutritionSection() {
  return (
    <div id="nutricion">
      {/* ---------- Nutrición & bienestar ---------- */}
      <section
        id="plan-nutricional"
        className="bg-canvas py-12 sm:py-16 lg:py-20"
        aria-labelledby="nutrition-title"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:grid-cols-[2fr_3fr] sm:gap-10 sm:px-8 lg:gap-16">
          {/* Whole landscape photo on phones; from 640px a 4:5 crop of the image, which is
              rendered about 1.67x the column width (hence the 67vw / 700px sizes) */}
          <Photo
            {...nutricion}
            sizes="(min-width: 1152px) 700px, (min-width: 640px) 67vw, 100vw"
            alt="Nutriólogo de Oralvita conversando con una paciente en su consultorio"
            className="aspect-4/3 rounded-2xl shadow-lg sm:aspect-4/5"
            imgClassName="sm:object-[60%_center]"
          />

          <div>
            <SectionHeader
              id="nutrition-title"
              eyebrow="Nutrición & Bienestar"
              title="Una alimentación que se adapta a ti"
              align="left"
            />
            <p className="mt-3 text-pretty lg:text-lg">
              Comer bien no tiene por qué ser complicado. Nuestro nutriólogo te
              escucha, conoce tu estilo de vida y diseña contigo un plan
              realista para que te sientas mejor cada día, con resultados que
              duran.
            </p>
            <a className={buttonClass("primary", "mt-7 w-full sm:w-auto")} href="#contacto">
              Agendar cita de nutrición
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Servicios de nutrición ---------- */}
      <section
        id="servicios-nutricion"
        className="bg-linear-to-b from-surface-tint to-surface-soft py-12 sm:py-16 lg:py-20"
        aria-labelledby="nutrition-services-title"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            id="nutrition-services-title"
            eyebrow="Servicios de nutrición"
            title="Te acompañamos en cada objetivo"
          />

          <ul className="mx-auto mt-8 grid max-w-xl gap-4 sm:max-w-4xl sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {services.map((service) => (
              <FeatureCard key={service.title} {...service} />
            ))}
          </ul>

          <div className="mt-8 text-center lg:mt-12">
            <a className={buttonClass("accent", "min-w-52")} href="#contacto">
              Comenzar mi plan
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

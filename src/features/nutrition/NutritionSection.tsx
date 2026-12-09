import { buttonClass } from "../../components/Button/buttonStyles";
import Photo from "../../components/Photo/Photo";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { nutricion } from "../../utils/images";

const benefits = [
  "Nutrición preventiva",
  "Dieta antiinflamatoria para encías",
  "Fortalecimiento dental natural",
];

export default function NutritionSection() {
  return (
    <section
      id="nutricion"
      className="bg-canvas py-12 sm:py-16 lg:py-20"
      aria-labelledby="nutrition-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        <Photo
          {...nutricion}
          sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 448px"
          alt="Nutrióloga sonriendo en su escritorio junto a un tazón de frutas y verduras"
          className="mx-auto aspect-4/5 w-full max-w-md rounded-2xl shadow-lg md:max-w-none"
          imgClassName="object-[center_30%]"
        />

        <div>
          <SectionHeader
            id="nutrition-title"
            eyebrow="Nutrición & Bienestar"
            title="Salud desde el interior: Nutrición y salud bucal"
            align="left"
          />
          <p className="mt-3 text-pretty lg:text-lg">
            En Oralvita entendemos que tu sonrisa refleja tu salud general. Te
            guiamos para fortalecer tus dientes y encías.
          </p>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm marker:text-primary sm:text-base">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <a className={buttonClass("primary", "mt-7 w-full sm:w-auto")} href="#contacto">
            Agendar cita de nutrición
          </a>
        </div>
      </div>
    </section>
  );
}

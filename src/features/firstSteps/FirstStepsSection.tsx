import { buttonClass } from "../../components/Button/buttonStyles";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import { ClipboardIcon, SmileIcon, ToothIcon } from "../../components/Icons/Icons";
import SectionHeader from "../../components/SectionHeader/SectionHeader";

const steps = [
  {
    icon: <ToothIcon />,
    title: "1. Diagnóstico Inicial",
    description: "Consulta completa y escaneo digital.",
  },
  {
    icon: <ClipboardIcon />,
    title: "2. Plan Personalizado",
    description: "Tratamiento adaptado a tus necesidades.",
  },
  {
    icon: <SmileIcon />,
    title: "3. Tu Sonrisa Ideal",
    description: "Seguimiento cercano y sin dolor.",
  },
];

export default function FirstStepsSection() {
  return (
    <section
      id="primeros-pasos"
      className="bg-canvas py-12 sm:py-16 lg:py-20"
      aria-labelledby="first-steps-title"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="first-steps-title"
          eyebrow="Primeros pasos"
          title="Tu camino hacia una sonrisa sana"
          subtitle="Inicia tu cuidado en 3 sencillos pasos:"
        />

        <ol className="mx-auto mt-8 grid max-w-xl gap-4 lg:mt-12 lg:max-w-none lg:grid-cols-3 lg:gap-6">
          {steps.map((step) => (
            <FeatureCard key={step.title} {...step} />
          ))}
        </ol>

        <div className="mt-8 text-center lg:mt-12">
          <a className={buttonClass("accent", "min-w-44")} href="#contacto">
            Comenzar hoy
          </a>
        </div>
      </div>
    </section>
  );
}

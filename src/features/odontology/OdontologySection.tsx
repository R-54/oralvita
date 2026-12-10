import { buttonClass } from "../../components/Button/buttonStyles";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import {
  BracesIcon,
  CheckIcon,
  CrownIcon,
  GumIcon,
  ImplantIcon,
  KidToothIcon,
  RootCanalIcon,
  ScalpelIcon,
} from "../../components/Icons/Icons";
import Photo from "../../components/Photo/Photo";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import { esteticaDental } from "../../utils/images";

const aestheticTreatments = [
  "Estética dental",
  "Diseño de sonrisa",
  "Blanqueamiento dental",
  "Carillas dentales",
  "Restauraciones estéticas",
];

const specialties = [
  {
    icon: <BracesIcon />,
    title: "Ortodoncia",
    description: "Alinea tus dientes y corrige tu mordida.",
  },
  {
    icon: <RootCanalIcon />,
    title: "Endodoncia",
    description: "Tratamiento de conductos para salvar tu diente.",
  },
  {
    icon: <GumIcon />,
    title: "Periodoncia",
    description: "Encías sanas que sostienen tu sonrisa.",
  },
  {
    icon: <KidToothIcon />,
    title: "Odontopediatría",
    description: "Cuidado dental para los más pequeños.",
  },
  {
    icon: <ScalpelIcon />,
    title: "Cirugía oral",
    description: "Extracciones y muelas del juicio con seguridad.",
  },
  {
    icon: <CrownIcon />,
    title: "Rehabilitación oral",
    description: "Coronas, puentes y prótesis para volver a sonreír.",
  },
  {
    icon: <ImplantIcon />,
    title: "Implantología",
    description: "Reemplaza dientes perdidos de forma fija y natural.",
  },
];

export default function OdontologySection() {
  return (
    <div id="odontologia">
      {/* ---------- Estética dental ---------- */}
      <section
        id="estetica"
        className="bg-surface-soft py-12 sm:py-16 lg:py-20"
        aria-labelledby="aesthetic-title"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:grid-cols-[2fr_3fr] sm:gap-10 sm:px-8 lg:gap-16">
          {/* Whole landscape photo on phones; from 640px a 4:5 crop of the image, which is
              rendered about 1.9x the column width (hence the 75vw / 770px sizes) */}
          <Photo
            {...esteticaDental}
            sizes="(min-width: 1152px) 770px, (min-width: 640px) 75vw, 100vw"
            alt="Equipo de odontólogos de Oralvita sonriendo en el consultorio"
            className="aspect-3/2 rounded-2xl shadow-lg sm:aspect-4/5"
            imgClassName="sm:object-[40%_center]"
          />

          <div>
            <SectionHeader
              id="aesthetic-title"
              eyebrow="Estética dental"
              title="La armonía natural de tu sonrisa"
              align="left"
            />
            <p className="mt-3 text-pretty lg:text-lg">
              Diseño de sonrisa, carillas de porcelana, blanqueamiento avanzado
              y resinas estéticas con la mínima intervención.
            </p>
            <ul className="mt-5 space-y-2.5">
              {aestheticTreatments.map((treatment) => (
                <li
                  key={treatment}
                  className="flex items-start gap-2.5 text-sm sm:text-base"
                >
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                  {treatment}
                </li>
              ))}
            </ul>
            <a
              className={buttonClass("primary", "mt-7 w-full sm:w-auto")}
              href="#contacto"
            >
              Ver tratamientos estéticos
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Odontología general ---------- */}
      <section
        id="especialidades"
        className="bg-linear-to-b from-surface-tint to-surface-soft py-12 sm:py-16 lg:py-20"
        aria-labelledby="specialties-title"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            id="specialties-title"
            eyebrow="Odontología general"
            title="Cuidado integral y especializado"
          />

          <ul className="mx-auto mt-8 grid max-w-xl gap-4 sm:max-w-4xl sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {specialties.map((specialty) => (
              <FeatureCard key={specialty.title} {...specialty} />
            ))}
          </ul>

          <div className="mt-8 text-center lg:mt-12">
            <a className={buttonClass("accent", "min-w-52")} href="#contacto">
              Explorar especialidades
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import anaZavala360 from "../assets/images/doctor-ana-zavala-360.webp";
import anaZavala600 from "../assets/images/doctor-ana-zavala-600.webp";
import andrikCardenas360 from "../assets/images/doctor-andrik-cardenas-360.webp";
import andrikCardenas600 from "../assets/images/doctor-andrik-cardenas-600.webp";
import bryanEscamilla360 from "../assets/images/doctor-bryan-escamilla-360.webp";
import bryanEscamilla600 from "../assets/images/doctor-bryan-escamilla-600.webp";
import calebGuardado360 from "../assets/images/doctor-caleb-guardado-360.webp";
import calebGuardado600 from "../assets/images/doctor-caleb-guardado-600.webp";
import carlosOrtiz360 from "../assets/images/doctor-carlos-ortiz-360.webp";
import carlosOrtiz600 from "../assets/images/doctor-carlos-ortiz-600.webp";
import dianaCastillo360 from "../assets/images/doctor-diana-castillo-360.webp";
import dianaCastillo600 from "../assets/images/doctor-diana-castillo-600.webp";
import evelynRamirez360 from "../assets/images/doctor-evelyn-ramirez-360.webp";
import evelynRamirez600 from "../assets/images/doctor-evelyn-ramirez-600.webp";
import esteticaDental640 from "../assets/images/estetica-dental-640.webp";
import esteticaDental1024 from "../assets/images/estetica-dental-1024.webp";
import esteticaDental1600 from "../assets/images/estetica-dental-1600.webp";
import nutricion640 from "../assets/images/nutricion-640.webp";
import nutricion1024 from "../assets/images/nutricion-1024.webp";
import nutricion1600 from "../assets/images/nutricion-1600.webp";
import welcomeHero640 from "../assets/images/welcome-hero-640.webp";
import welcomeHero960 from "../assets/images/welcome-hero-960.webp";
import welcomeHero1280 from "../assets/images/welcome-hero-1280.webp";

/** A photo available in several widths, ready to spread into <Photo>. */
export interface ResponsiveImage {
  /** Fallback/default file */
  src: string;
  /** `url widthw` candidates; the browser picks one using the `sizes` attribute */
  srcSet: string;
  /** Intrinsic size of the largest file (gives the browser the aspect ratio) */
  width: number;
  height: number;
}

// 16:9; 1280px is the largest size available from the source photo
export const welcomeHero: ResponsiveImage = {
  src: welcomeHero960,
  srcSet: `${welcomeHero640} 640w, ${welcomeHero960} 960w, ${welcomeHero1280} 1280w`,
  width: 1280,
  height: 720,
};

// Landscape (3:2): shown whole on phones, cropped to 4:5 from 640px up
export const esteticaDental: ResponsiveImage = {
  src: esteticaDental1024,
  srcSet: `${esteticaDental640} 640w, ${esteticaDental1024} 1024w, ${esteticaDental1600} 1600w`,
  width: 1600,
  height: 1068,
};

/** Team portraits: cropped to head and shoulders at 4:5, in 360 and 600 px widths. */
function doctorPhoto(w360: string, w600: string): ResponsiveImage {
  return { src: w600, srcSet: `${w360} 360w, ${w600} 600w`, width: 600, height: 750 };
}

export const doctorPhotos = {
  anaZavala: doctorPhoto(anaZavala360, anaZavala600),
  andrikCardenas: doctorPhoto(andrikCardenas360, andrikCardenas600),
  bryanEscamilla: doctorPhoto(bryanEscamilla360, bryanEscamilla600),
  calebGuardado: doctorPhoto(calebGuardado360, calebGuardado600),
  carlosOrtiz: doctorPhoto(carlosOrtiz360, carlosOrtiz600),
  dianaCastillo: doctorPhoto(dianaCastillo360, dianaCastillo600),
  evelynRamirez: doctorPhoto(evelynRamirez360, evelynRamirez600),
};

// Landscape (4:3): shown whole on phones, cropped to 4:5 from 640px up
export const nutricion: ResponsiveImage = {
  src: nutricion1024,
  srcSet: `${nutricion640} 640w, ${nutricion1024} 1024w, ${nutricion1600} 1600w`,
  width: 1600,
  height: 1200,
};

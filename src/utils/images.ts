import esteticaDental480 from "../assets/images/estetica-dental-480.webp";
import esteticaDental864 from "../assets/images/estetica-dental-864.webp";
import nutricion480 from "../assets/images/nutricion-480.webp";
import nutricion864 from "../assets/images/nutricion-864.webp";
import welcomeHero640 from "../assets/images/welcome-hero-640.webp";
import welcomeHero960 from "../assets/images/welcome-hero-960.webp";
import welcomeHero1320 from "../assets/images/welcome-hero-1320.webp";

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

// Originals live in src/assets/images/originals/ (not bundled)
export const welcomeHero: ResponsiveImage = {
  src: welcomeHero960,
  srcSet: `${welcomeHero640} 640w, ${welcomeHero960} 960w, ${welcomeHero1320} 1320w`,
  width: 1320,
  height: 735,
};

export const esteticaDental: ResponsiveImage = {
  src: esteticaDental864,
  srcSet: `${esteticaDental480} 480w, ${esteticaDental864} 864w`,
  width: 864,
  height: 1152,
};

export const nutricion: ResponsiveImage = {
  src: nutricion864,
  srcSet: `${nutricion480} 480w, ${nutricion864} 864w`,
  width: 864,
  height: 1152,
};

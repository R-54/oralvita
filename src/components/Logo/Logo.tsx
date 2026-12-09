import logoDark from "../../assets/brand/oralvita-logo-horizontal.webp";
import logoDark2x from "../../assets/brand/oralvita-logo-horizontal@2x.webp";
import logoLight from "../../assets/brand/oralvita-logo-horizontal-light.webp";
import logoLight2x from "../../assets/brand/oralvita-logo-horizontal-light@2x.webp";

// Intrinsic size of the 1x files: lets the browser reserve space before load (no layout shift)
const WIDTH = 142;
const HEIGHT = 44;

const sources = {
  dark: { src: logoDark, srcSet: `${logoDark} 1x, ${logoDark2x} 2x` },
  light: { src: logoLight, srcSet: `${logoLight} 1x, ${logoLight2x} 2x` },
} as const;

interface LogoProps {
  /** "dark" (full color) for light backgrounds, "light" (cream) for dark backgrounds. */
  tone?: keyof typeof sources;
  alt?: string;
  /** Sizing: set a height (default `h-11`), the width follows the aspect ratio. */
  className?: string;
}

export default function Logo({ tone = "dark", alt = "Oralvita", className = "h-11" }: LogoProps) {
  const { src, srcSet } = sources[tone];

  return (
    <img
      src={src}
      srcSet={srcSet}
      width={WIDTH}
      height={HEIGHT}
      alt={alt}
      decoding="async"
      className={`block w-auto ${className}`}
    />
  );
}

import { useState } from "react";

import { type ResponsiveImage } from "../../utils/images";

interface PhotoProps extends Partial<Omit<ResponsiveImage, "src">> {
  src: string;
  alt: string;
  /**
   * How wide the image is displayed at each breakpoint, so the browser can pick
   * the right `srcSet` file, e.g. "(min-width: 1024px) 50vw, 100vw".
   */
  sizes?: string;
  /** Classes for the wrapper: size, aspect ratio, radius, shadow... */
  className?: string;
  /** Classes for the <img>, e.g. a custom object-position. */
  imgClassName?: string;
  /** Load eagerly with high priority (above-the-fold images). */
  priority?: boolean;
}

/**
 * Responsive image with a soft gradient placeholder that stays visible while
 * the photo loads, or permanently if the file fails to load.
 */
export default function Photo({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-linear-to-br from-placeholder-from to-placeholder-to ${className}`}
    >
      {!failed && (
        <img
          className={`block size-full object-cover ${imgClassName}`}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

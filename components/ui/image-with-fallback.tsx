"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc?: string;
};

export function ImageWithFallback({
  src,
  fallbackSrc = "/profile-fallback.png",
  alt,
  ...props
}: ImageWithFallbackProps) {
  const [activeSrc, setActiveSrc] = useState(src);

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      onError={() => {
        if (activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
        }
      }}
    />
  );
}

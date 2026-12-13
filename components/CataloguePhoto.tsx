"use client";

import { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

export default function CataloguePhoto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    setUnavailable(false);
  }, [src]);

  if (unavailable) {
    return (
      <div
        role="img"
        aria-label={`${alt} image unavailable`}
        className={`grid place-items-center bg-[#e8eee9] p-5 text-center text-[#52655b] ${className}`}
      >
        <div>
          <ImageOff className="mx-auto mb-2" size={22} />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setUnavailable(true)}
      className={className}
    />
  );
}

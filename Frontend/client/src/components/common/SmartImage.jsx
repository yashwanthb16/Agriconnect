import { useState } from "react";
import { CATEGORY_FALLBACKS } from "../../data/imageRegistry";

function SmartImage({ src, alt, category, className = "", loading = "lazy" }) {
  const fallbackSrc = CATEGORY_FALLBACKS[category] || "/assets/fallbacks/crops.svg";
  const [failedSrc, setFailedSrc] = useState(null);

  const isFailed = failedSrc !== null && failedSrc === src;
  const resolvedSrc = !src || isFailed ? fallbackSrc : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (src && failedSrc !== src) setFailedSrc(src);
      }}
    />
  );
}

export default SmartImage;

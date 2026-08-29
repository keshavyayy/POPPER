import { type ImgHTMLAttributes, useState } from "react";

export function ImageWithFallback({ alt, className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div aria-label={alt} className={`bg-stone-200 ${className ?? ""}`} />;
  return <img {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
}

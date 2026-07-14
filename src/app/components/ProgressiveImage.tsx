import { useState, type ImgHTMLAttributes } from "react";
import { handleImageError, imageUrl } from "../lib/images";
import { cn } from "./ui/utils";

interface ProgressiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "className" | "onError"> {
  readonly src: string;
  readonly wrapperClassName?: string;
  readonly imageClassName?: string;
  readonly shimmerClassName?: string;
}

export function ProgressiveImage({
  src,
  alt,
  wrapperClassName,
  imageClassName,
  shimmerClassName,
  onLoad,
  ...props
}: Readonly<ProgressiveImageProps>) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={cn("relative block overflow-hidden bg-[#1B1814]", wrapperClassName)}>
      <span
        className={cn(
          "absolute inset-0 bg-[linear-gradient(110deg,#1B1814_8%,#2A211A_18%,#1B1814_33%)] bg-size-[200%_100%] opacity-100 transition-opacity duration-500 motion-safe:animate-[shimmer_1.35s_linear_infinite]",
          loaded && "opacity-0",
          shimmerClassName
        )}
        aria-hidden="true"
      />
      <img
        {...props}
        src={imageUrl(src)}
        alt={alt}
        className={cn(
          "h-full w-full object-cover opacity-0 blur-sm transition-all duration-700 motion-reduce:transition-none",
          loaded && "opacity-100 blur-0",
          imageClassName
        )}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          handleImageError(event);
          setLoaded(true);
        }}
      />
    </span>
  );
}

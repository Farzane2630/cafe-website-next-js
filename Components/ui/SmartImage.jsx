import React, { useState } from "react";
import { Coffee } from "lucide-react";
import { cn } from "@/lib/format";

export default function SmartImage({
  src,
  alt,
  className,
  containerClassName,
  priority = false,
  sizes,
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-surface text-ink-muted",
          containerClassName,
          className
        )}
        role="img"
        aria-label={alt || "Coffee illustration"}
      >
        <Coffee className="h-8 w-8 opacity-45" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

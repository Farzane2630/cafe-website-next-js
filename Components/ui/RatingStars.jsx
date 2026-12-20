import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/format";

export default function RatingStars({ rating = 5, size = "sm", className }) {
  const fullCount = Math.round(Number(rating) || 0);
  const iconClass = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`Rated ${Number(rating).toFixed(1)} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={cn(
            iconClass,
            value <= fullCount
              ? "fill-accent-light text-accent-light"
              : "fill-transparent text-border-strong"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

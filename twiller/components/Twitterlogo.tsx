"use client";

import React from "react";

interface TwitterLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function TwitterLogo({
  className = "",
  size = "md",
}: TwitterLogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  return (
    <svg
      viewBox="0 0 1200 1227"
      className={`${sizeClasses[size]} ${className}`}
      fill="currentColor"
      aria-label="X"
    >
      <path d="M714.2 519.7L1160.9 0H1055.1L664.3 450.8L351.1 0H0L468.2 681.8L0 1226.4H105.8L518.1 752.5L848.9 1226.4H1200L714.2 519.7ZM569.3 687.8L521.6 619.9L140.6 79.7H300.4L607.7 514.5L655.4 582.4L1055.1 1146.8H895.3L569.3 687.8Z" />
    </svg>
  );
}
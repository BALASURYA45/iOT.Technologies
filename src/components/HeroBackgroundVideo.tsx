"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface HeroBackgroundVideoProps {
  className?: string;
  overlayClassName?: string;
}

export function HeroBackgroundVideo({
  className = "",
  overlayClassName = "bg-[#06112F]/45",
}: HeroBackgroundVideoProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (prefersReduced) {
      vid.pause();
    } else {
      vid.play().catch(() => {
        // Autoplay fallback gracefully keeps the poster frame visible
      });
    }
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <video
        ref={videoRef}
        autoPlay={!prefersReduced}
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/digital-network-poster.jpg"
        className="h-full w-full object-cover opacity-85"
      >
        <source src="/videos/digital-network-bg.webm" type="video/webm" />
      </video>
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className="bg-tech-grid-dark absolute inset-0 opacity-45" />
    </div>
  );
}

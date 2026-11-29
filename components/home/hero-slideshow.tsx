"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/unilag-edit.jpg",
    alt: "Aerial view of the University of Lagos campus beside the lagoon",
    crop: false,
  },
  {
    src: "/unilag-edit2.jpg",
    alt: "Lagoon-front grounds at the University of Lagos, with palms and the Third Mainland Bridge",
    crop: false,
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden>
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt=""
          fill
          priority={slideIndex === 0}
          sizes="100vw"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
            slide.crop ? "scale-[1.12]" : ""
          } ${slideIndex === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** The campaign reels from the mobile home banner, in the same order. */
const SLIDES = [
  {
    src: "/images/banners/bike.jpg",
    alt: "Bike Rental. Freedom to Ride, Anytime",
    href: "/bikes-scooters",
    label: "Bike rental. Book now",
  },
  {
    src: "/images/banners/car.jpg",
    alt: "Car Rental. Comfortable Rides for Every Journey",
    href: "/cars",
    label: "Car rental. Book now",
  },
  {
    src: "/images/banners/van.jpg",
    alt: "Van Rental. Spacious Group Travel",
    href: "/vans",
    label: "Van rental. Book now",
  },
  {
    src: "/images/banners/puncture.jpg",
    alt: "Puncture Service. On-Spot Help, Anytime, Anywhere",
    href: "/mobile-puncher",
    label: "Puncture service. Request help",
  },
  {
    src: "/images/banners/tow.jpg",
    alt: "Tow Vehicle Service. Breakdown Recovery and Roadside Assistance",
    href: "/tow-vehicle",
    label: "Tow vehicle service. Request tow",
  },
];

const AUTO_ADVANCE_MS = 5000;

export function CampaignRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = (next + SLIDES.length) % SLIDES.length;
    const wrapsBack = target === 0 && index === SLIDES.length - 1;
    track.scrollTo({
      left: target * track.clientWidth,
      // Rewinding through every slide looks like a scrub, so restart flat instead.
      behavior: wrapsBack ? "auto" : "smooth",
    });
    setIndex(target);
  }, [index]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => goTo(index + 1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [index, paused, goTo]);

  function onScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const settled = Math.round(track.scrollLeft / track.clientWidth);
    if (settled !== index) setIndex(settled);
  }

  return (
    <section className="container-page py-4 lg:py-5" aria-label="Featured offers">
      <div
        className="relative mx-auto w-full max-w-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-[26px] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SLIDES.map((slide, slideIndex) => (
            <Link
              key={slide.src}
              href={slide.href}
              aria-label={slide.label}
              tabIndex={slideIndex === index ? 0 : -1}
              className="relative block w-full shrink-0 snap-center overflow-hidden rounded-[26px] ring-1 ring-line"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={1600}
                height={914}
                sizes="(min-width: 1280px) 1200px, 94vw"
                priority={slideIndex === 0}
                // The off-screen slides scroll into view on the auto-advance timer,
                // so native lazy loading would show a blank frame first.
                loading={slideIndex === 0 ? undefined : "eager"}
                className="h-auto w-full select-none"
                draggable={false}
              />
            </Link>
          ))}
        </div>

        <div className="absolute bottom-4 right-4 hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous offer"
            className="grid size-9 place-items-center rounded-full bg-white/85 text-ink shadow-lg backdrop-blur transition hover:bg-white"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next offer"
            className="grid size-9 place-items-center rounded-full bg-white/85 text-ink shadow-lg backdrop-blur transition hover:bg-white"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {SLIDES.map((slide, dotIndex) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(dotIndex)}
              aria-label={`Show ${slide.alt.split(".")[0]}`}
              aria-current={dotIndex === index}
              className={`h-2 rounded-full transition-all ${
                dotIndex === index ? "w-6 bg-brand-600" : "w-2 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

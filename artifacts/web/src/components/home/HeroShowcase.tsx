import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import frame from "@/assets/hero-showcase/frame.webp";
import willowDesktop from "@/assets/hero-showcase/willowrealestategroup-com-desktop.webp";
import willowMobile from "@/assets/hero-showcase/willowrealestategroup-com-mobile.webp";
import interiorDesktop from "@/assets/hero-showcase/interiorfinishesreno-com-desktop.webp";
import interiorMobile from "@/assets/hero-showcase/interiorfinishesreno-com-mobile.webp";
import legacyDesktop from "@/assets/hero-showcase/legacyoutdoorlivingnv-com-desktop.webp";
import legacyMobile from "@/assets/hero-showcase/legacyoutdoorlivingnv-com-mobile.webp";
import montanaDesktop from "@/assets/hero-showcase/mtcounselingsolutions-com-desktop.webp";
import montanaMobile from "@/assets/hero-showcase/mtcounselingsolutions-com-mobile.webp";
import liquidDesktop from "@/assets/hero-showcase/liquidsoulhydration-com-desktop.webp";
import liquidMobile from "@/assets/hero-showcase/liquidsoulhydration-com-mobile.webp";
import emboxedDesktop from "@/assets/hero-showcase/emboxed-com-desktop.webp";
import emboxedMobile from "@/assets/hero-showcase/emboxed-com-mobile.webp";

// Quotes are exact excerpts of the reviews in the portfolio. Stars only for confirmed 5-star Google reviews.
const slides = [
  {
    business: "Willow Realty Group", reviewer: "Mark Nelson", stars: true, accent: "#C5DA5A", status: "#0A1526",
    desktop: willowDesktop, mobile: willowMobile,
    quote: "The lead generation has been amazing, we have been converting leads into actual customers because of this website.",
  },
  {
    business: "Interior Finishes", reviewer: "Francisca Rangel", stars: false, accent: "#D0AC62", status: "#192223",
    desktop: interiorDesktop, mobile: interiorMobile,
    quote: "We feel like our new website finally reflects the quality of the work we provide.",
  },
  {
    business: "Legacy Outdoor Living", reviewer: "Alan Garcia", stars: true, accent: "#9B3446", status: "#33362E",
    desktop: legacyDesktop, mobile: legacyMobile,
    quote: "The entire website was completed in less than a week, while other companies I spoke with were quoting around six weeks.",
  },
  {
    business: "Montana Counseling Solutions", reviewer: "Bobbie Wold", stars: true, accent: "#4C73A6", status: "#FFFFFF",
    desktop: montanaDesktop, mobile: montanaMobile,
    quote: "The Graylock Digital team did an amazing job on my new website, and I’ve already seen an increase in new client inquiries since it launched.",
  },
  {
    business: "Liquid Soul Hydration", reviewer: "Cassandra Smith", stars: true, accent: "#C4602F", status: "#1D4A52",
    desktop: liquidDesktop, mobile: liquidMobile,
    quote: "The creative design was excellent, the communication was clear and the turnaround time was quicker than I expected.",
  },
  {
    business: "Emboxed", reviewer: "Emily Berg", stars: false, accent: "#A68B5B", status: "#0A0C0E",
    desktop: emboxedDesktop, mobile: emboxedMobile,
    quote: "After working with two other designers before finding Graylock Digital, I can confidently say the difference was night and day.",
  },
];

const SLIDE_MS = 9000;
const FADE_MS = 1100;

// Screen positions inside the 1088x708 device frame.
const laptopScreen = { left: "11.21%", top: "5.08%", width: "78.21%", height: "76.55%" };
const phoneScreen = { left: "76.29%", top: "36.02%", width: "18.75%", height: "62.29%" };

export function HeroShowcase({ eager = false }: { eager?: boolean }) {
  const [{ active, previous }, setView] = useState({ active: 0, previous: 0 });
  const [mounted, setMounted] = useState<number[]>([0]);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const request = useRef(0);
  const reducedMotion = useReducedMotion();

  // Decode the next screens before switching so a fade never reveals an empty screen.
  const go = useCallback(async (index: number) => {
    const next = (index + slides.length) % slides.length;
    const id = ++request.current;
    await Promise.all(
      [slides[next].desktop, slides[next].mobile].map((src) => {
        const image = new Image();
        image.src = src;
        return image.decode().catch(() => undefined);
      }),
    );
    if (id !== request.current) return;
    setMounted((list) => (list.includes(next) ? list : [...list, next]));
    setView((view) => (view.active === next ? view : { active: next, previous: view.active }));
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    }, { threshold: 0.25 });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Preload the upcoming slide.
  useEffect(() => {
    if (!visible) return;
    const next = (active + 1) % slides.length;
    setMounted((list) => (list.includes(next) ? list : [...list, next]));
  }, [active, visible]);

  const playing = visible && !hovered && !focused && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => void go(active + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, playing, go]);

  const onPointerUp = (event: PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) void go(active + (dx < 0 ? 1 : -1));
  };

  // Incoming layer fades in over the outgoing one, so the screen never dims mid-transition.
  const layer = (index: number) => ({
    opacity: index === active || index === previous ? 1 : 0,
    zIndex: index === active ? 2 : index === previous ? 1 : 0,
    transition: index === active && !reducedMotion ? `opacity ${FADE_MS}ms ease-in-out` : "none",
  });

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Client websites and reviews"
      className="w-full pointer-events-auto touch-pan-y"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") swipeStart.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (swipeStart.current = null)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div className="relative aspect-[1088/708] w-full">
        <div className="absolute overflow-hidden isolate" style={laptopScreen}>
          {mounted.map((i) => (
            <img
              key={i}
              src={slides[i].desktop}
              alt={i === active ? `${slides[i].business} website on a laptop` : ""}
              aria-hidden={i !== active}
              loading={eager ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={layer(i)}
            />
          ))}
        </div>
        <div className="absolute overflow-hidden isolate" style={phoneScreen}>
          {mounted.map((i) => (
            <div key={i} className="absolute inset-0 flex flex-col" style={{ ...layer(i), backgroundColor: slides[i].status }}>
              <div className="h-[5%] shrink-0" />
              <img
                src={slides[i].mobile}
                alt={i === active ? `${slides[i].business} website on a phone` : ""}
                aria-hidden={i !== active}
                loading={eager ? "eager" : "lazy"}
                className="min-h-0 w-full flex-1 object-cover object-top"
              />
            </div>
          ))}
        </div>
        <img
          src={frame}
          alt=""
          aria-hidden="true"
          loading={eager ? "eager" : "lazy"}
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
        />
      </div>

      {/* All reviews share one grid cell, so the card keeps the height of the longest one. */}
      <div
        className="relative z-10 mx-auto mt-4 grid w-full max-w-[410px] lg:mr-0 lg:max-w-[340px] xl:mr-auto xl:max-w-[410px] rounded-lg border-2 bg-white shadow-lg lg:mt-[-108px] xl:translate-x-[-92px]"
        style={{ borderColor: slides[active].accent, transition: reducedMotion ? "none" : `border-color ${FADE_MS}ms` }}
      >
        {slides.map((slide, i) => (
          <figure
            key={slide.business}
            aria-hidden={i !== active}
            className="col-start-1 row-start-1 flex flex-col p-4 text-left"
            style={{
              opacity: i === active ? 1 : 0,
              visibility: i === active ? "visible" : "hidden",
              transition: reducedMotion
                ? "none"
                : i === active
                  ? `opacity 600ms ease ${FADE_MS - 600}ms, visibility 0s`
                  : "opacity 450ms ease, visibility 0s 450ms",
            }}
          >
            {slide.stars && (
              <div role="img" aria-label="5 out of 5 stars" className="mb-1.5 text-base leading-none tracking-wider text-[#F4B400]">
                ★★★★★
              </div>
            )}
            <blockquote className="font-sans text-sm leading-relaxed text-[#1f2328] md:text-[0.95rem]">
              <span className="box-decoration-clone bg-[#FCEFB4] px-0.5">“{slide.quote}”</span>
            </blockquote>
            <figcaption className="mt-auto pt-3 font-sans text-xs text-[#555c66]">
              <span className="block text-sm font-bold text-[#1f2328]">{slide.reviewer}</span>
              {slide.business}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-2 flex justify-center xl:translate-x-[-92px]">
        {slides.map((slide, i) => (
          <button
            key={slide.business}
            type="button"
            aria-label={`Show ${slide.business}`}
            aria-current={i === active}
            onClick={() => void go(i)}
            className="group flex h-7 min-w-6 items-center justify-center px-1"
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-white" : "w-1.5 bg-white/35 group-hover:bg-white/60"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

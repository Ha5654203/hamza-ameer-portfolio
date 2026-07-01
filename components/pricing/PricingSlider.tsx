"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode, Mousewheel } from "swiper/modules";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { pricingCards, PricingCard } from "./PricingConfig";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";

export function PricingSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Entrance animation for header and cards
    gsap.fromTo(
      containerRef.current.querySelectorAll(".animate-fade-in"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  const handleCardClick = () => {
    // Scroll to the configurator section smoothly
    const configuratorEl = document.getElementById("configurator-section");
    if (configuratorEl) {
      configuratorEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 bg-neutral-100 dark:bg-neutral-900 border-t border-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-in">
          <div>
            <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-muted-foreground block mb-3">
              01 / Packages
            </span>
            <h2
              className="text-4xl md:text-5xl font-black uppercase tracking-tight"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              Explore Plans
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest hidden sm:block mr-2">
              Grab & drag to scroll
            </p>
            {/* Custom Monochromatic Navigation Buttons */}
            <button
              ref={prevRef}
              className="swiper-prev-btn cursor-pointer flex items-center justify-center w-12 h-12 rounded-full border border-border bg-background hover:bg-foreground hover:text-background transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              ref={nextRef}
              className="swiper-next-btn cursor-pointer flex items-center justify-center w-12 h-12 rounded-full border border-border bg-background hover:bg-foreground hover:text-background transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Swiper Slider Wrapper */}
      <div className="w-full px-6 md:px-12 max-w-7xl mx-auto overflow-visible">
        <Swiper
          modules={[Navigation, FreeMode, Mousewheel]}
          spaceBetween={24}
          slidesPerView="auto"
          grabCursor={true}
          freeMode={true}
          mousewheel={{ forceToAxis: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            // Bind navigation elements after components mount
            if (swiper.params.navigation && typeof swiper.params.navigation !== "boolean") {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.1,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 1.8,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2.3,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 2.8,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 3.3,
              spaceBetween: 28,
            },
          }}
          className="swiper-container !overflow-visible animate-fade-in"
        >
          {pricingCards.map((card: PricingCard, idx: number) => {
            const isBlack = card.bg === "black";
            return (
              <SwiperSlide key={card.id} className="!h-auto max-w-[350px]">
                <div
                  className="flex flex-col justify-between p-8 sm:p-10 h-[520px] transition-all duration-300 hover:-translate-y-2 border relative"
                  style={{
                    backgroundColor: isBlack ? "#0a0a0a" : "#fafafa",
                    color: isBlack ? "#fff" : "#000",
                    borderColor: isBlack ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
                  }}
                >
                  {/* Accent bottom line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[3px]"
                    style={{
                      backgroundColor: isBlack ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)",
                    }}
                  />

                  {/* Top card row */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="text-[9px] font-mono uppercase tracking-[0.4em]"
                        style={{ opacity: 0.4 }}
                      >
                        {card.label}
                      </span>
                      <span
                        className="text-[9px] font-mono uppercase tracking-[0.3em]"
                        style={{ opacity: 0.3 }}
                      >
                        {String(idx + 1).padStart(2, "0")} / {String(pricingCards.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className="text-2xl font-black uppercase leading-tight mb-2 tracking-tight"
                      style={{ fontFamily: "var(--font-syne), sans-serif" }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-[11px] font-mono leading-relaxed mb-8"
                      style={{ opacity: 0.5 }}
                    >
                      {card.tagline}
                    </p>

                    {/* Features list */}
                    <ul className="flex flex-col gap-3">
                      {card.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-[11px] font-mono leading-relaxed">
                          <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ opacity: 0.6 }} />
                          <span style={{ opacity: 0.8 }}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & CTA Row */}
                  <div className="mt-8">
                    <div className="mb-4">
                      <span
                        className="text-[8px] font-mono uppercase tracking-[0.3em] block mb-1"
                        style={{ opacity: 0.4 }}
                      >
                        Starting at
                      </span>
                      <span className="text-2xl font-bold tracking-tight">
                        {card.startingAt}
                      </span>
                    </div>

                    <button
                      onClick={handleCardClick}
                      className="w-full py-3 text-center font-mono text-[10px] uppercase tracking-widest font-bold border transition-colors duration-300 cursor-pointer"
                      style={{
                        borderColor: isBlack ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)",
                        color: isBlack ? "#fff" : "#000",
                        backgroundColor: "transparent",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = isBlack ? "#fff" : "#000";
                        e.currentTarget.style.color = isBlack ? "#000" : "#fff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = isBlack ? "#fff" : "#000";
                      }}
                    >
                      Inquire / Customise
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}

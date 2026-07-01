"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cardStack } from "./PricingConfig";

gsap.registerPlugin(ScrollTrigger);

export function CardStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<HTMLElement[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    const dots = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>(".progress-dot")
    );
    const total = cards.length;

    // ── Initial state: stack all cards, front card on top ──
    cards.forEach((card, i) => {
      gsap.set(card, {
        y: i * 10,
        scale: 1 - i * 0.03,
        opacity: 1,
        yPercent: 0,
        zIndex: total - i,   // card 0 → zIndex 5, card 4 → zIndex 1
      });
    });

    // ── ScrollTrigger: one big scrubbed timeline ──
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${total * 120}%`,
        scrub: 1.5,
        pin: true,
        pinSpacing: true,
        onUpdate(self) {
          // ── Imperative z-index management (works on both fwd + back scroll) ──
          const rawActive = self.progress * (total - 0.001);
          const activeIdx = Math.min(Math.floor(rawActive), total - 1);
          const fracInSlot = rawActive - activeIdx; // 0 → 1 within current card's slot

          cards.forEach((card, i) => {
            if (i < activeIdx) {
              // Already dismissed — pushed to very bottom
              card.style.zIndex = "0";
            } else if (i === activeIdx) {
              // Current front card: stays on TOP throughout its exit animation
              card.style.zIndex = String(total + 2);
            } else if (i === activeIdx + 1) {
              // Next card: sits JUST below current card while it's loading
              card.style.zIndex = String(total + 1);
            } else {
              // Deeper stack
              card.style.zIndex = String(total - (i - activeIdx));
            }
          });

          // Update active state + dots
          setActiveIndex(activeIdx);
          dots.forEach((dot, i) => {
            dot.style.backgroundColor = i <= activeIdx ? "currentColor" : "transparent";
          });
        },
      },
    });

    // ── One keyframe per card: card slides OUT upward ──
    // Each card occupies duration=1 in timeline. Gap between = 0.
    cards.forEach((card, i) => {
      if (i < total - 1) {
        tl.to(
          card,
          {
            yPercent: -110,
            scale: 0.92,
            opacity: 0,
            ease: "power2.inOut",
            duration: 1,
          },
          i  // absolute position = card index
        );

        // Next card lifts from stacked offset to flat (y=0, scale=1)
        tl.to(
          cards[i + 1],
          {
            y: 0,
            scale: 1,
            ease: "power3.out",
            duration: 1,
          },
          i  // same position — but z-index is controlled by onUpdate, NOT here
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-neutral-100 dark:bg-neutral-900 overflow-hidden"
    >
      {/* ── Stack wrapper ── */}
      <div
        className="absolute inset-0 flex items-center justify-center px-4 md:px-12"
        style={{ perspective: "1400px" }}
      >
        <div className="relative w-full max-w-4xl mx-auto" style={{ height: "68vh" }}>
          {cardStack.map((card, i) => (
            <div
              key={card.id}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className="pricing-card absolute inset-0 overflow-hidden"
              style={{
                backgroundColor: card.bg === "black" ? "#0a0a0a" : "#fafafa",
                color: card.bg === "black" ? "#fff" : "#000",
                willChange: "transform, opacity",
                borderRadius: "2px",
                border: card.bg === "black" ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.08)",
              }}
            >
              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px]"
                style={{ backgroundColor: card.bg === "black" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)" }}
              />

              {/* Card body */}
              <div className="flex h-full">
                {/* Main content */}
                <div className="flex-1 flex flex-col justify-between p-8 md:p-12 lg:p-14">
                  {/* Top row */}
                  <div className="flex items-start justify-between">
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
                      {String(i + 1).padStart(2, "0")} / {String(cardStack.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Center: tagline */}
                  <div className="flex-1 flex items-center">
                    <p
                      className="text-sm md:text-base uppercase tracking-[0.2em] font-light max-w-xs leading-loose"
                      style={{ opacity: 0.5, fontFamily: "var(--font-syne), sans-serif" }}
                    >
                      {card.tagline}
                    </p>
                  </div>

                  {/* Bottom: title + price */}
                  <div className="flex items-end justify-between gap-4">
                    <h2
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-none tracking-tight"
                      style={{ fontFamily: "var(--font-syne), sans-serif" }}
                    >
                      {card.title}
                    </h2>

                    <div className="text-right shrink-0 pb-1">
                      <p
                        className="text-[9px] font-mono uppercase tracking-[0.3em] mb-1"
                        style={{ opacity: 0.4 }}
                      >
                        Starting at
                      </p>
                      <p className="text-lg md:text-xl font-bold tracking-tight">{card.startingAt}</p>
                    </div>
                  </div>
                </div>

                {/* Right image block */}
                {card.image && (
                  <div
                    className="hidden md:block w-48 lg:w-72 border-l relative overflow-hidden h-full"
                    style={{
                      borderColor: card.bg === "black" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
                    }}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="object-cover w-full h-full grayscale filter contrast-[1.08] brightness-[0.9] opacity-75 transition-all duration-700 hover:scale-[1.03] hover:brightness-100"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    {/* Corner index overlay */}
                    <div
                      className="absolute top-4 right-4 w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-bold bg-background/20 backdrop-blur-xs"
                      style={{
                        borderColor: card.bg === "black" ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.2)",
                        color: card.bg === "black" ? "#fff" : "#000",
                      }}
                    >
                      {i + 1}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress dots */}
      <div className="absolute right-5 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50 text-current">
        {cardStack.map((_, i) => (
          <div
            key={i}
            className="progress-dot w-1.5 h-1.5 rounded-full border border-current transition-all duration-300"
            style={{ opacity: i === 0 ? 1 : 0.4 }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-500"
        style={{ opacity: activeIndex === 0 ? 0.5 : 0 }}
      >
        <span className="text-[8px] font-mono uppercase tracking-[0.35em]">Scroll</span>
        <div className="w-px h-6 bg-current opacity-30" />
      </div>
    </div>
  );
}

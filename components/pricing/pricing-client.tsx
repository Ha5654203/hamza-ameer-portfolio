"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PricingSlider } from "./PricingSlider";
import { Configurator } from "./Configurator";
import { PricingFooter } from "./PricingFooter";

gsap.registerPlugin(ScrollTrigger);

export function PricingClient() {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heroRef.current) return;

    // Hero entrance animation
    const tagline = heroRef.current.querySelector(".hero-tagline");
    const title = heroRef.current.querySelector(".hero-title");
    const sub = heroRef.current.querySelector(".hero-sub");
    const scrollHint = heroRef.current.querySelector(".hero-scroll-hint");

    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(tagline, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
      .fromTo(title, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "-=0.3")
      .fromTo(sub, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
      .fromTo(scrollHint, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.1");

    return () => { tl.kill(); };
  }, []);

  return (
    <main className="bg-background text-foreground overflow-x-hidden transition-colors duration-300">
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-black text-white"
      >
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "256px 256px",
          }}
        />

        {/* Decorative corner marks */}
        <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-white/20" />
        <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-white/20" />
        <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-white/20" />
        <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-white/20" />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <p className="hero-tagline text-[9px] font-mono uppercase tracking-[0.5em] text-white/40 mb-8">
            Transparent Pricing — Zain Ali Mughal
          </p>
          <h1
            className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-none mb-6"
            style={{ fontFamily: "var(--font-syne), sans-serif", letterSpacing: "0.05em" }}
          >
            Invest in
            <br />
            <span style={{ WebkitTextStroke: "1.5px white", color: "transparent", letterSpacing: "0.08em" }}>
              Results
            </span>
          </h1>
          <p className="hero-sub text-sm md:text-base font-mono text-white/50 max-w-md mx-auto leading-relaxed">
            Scroll through service options, configure your build, and get an instant custom price estimate — no forms, no calls, no BS.
          </p>

          {/* Live estimate badge */}
          <div className="hero-scroll-hint mt-12 inline-flex flex-col items-center gap-3">
            <div className="border border-white/20 px-6 py-3 text-[9px] font-mono uppercase tracking-[0.3em] text-white/50">
              Scroll to explore services ↓
            </div>
            <div className="w-px h-10 bg-white/10" />
          </div>
        </div>

        {/* Marquee stripe */}
        <div className="absolute bottom-0 left-0 right-0 h-10 border-t border-white/10 bg-black flex items-center overflow-hidden">
          <div
            className="flex gap-16 whitespace-nowrap text-[9px] font-mono uppercase tracking-[0.4em] text-white/20 will-change-transform"
            style={{ animation: "scroll 30s linear infinite" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <React.Fragment key={i}>
                <span>Landing Page</span>
                <span>·</span>
                <span>Full Stack</span>
                <span>·</span>
                <span>E-Commerce</span>
                <span>·</span>
                <span>Custom Tool</span>
                <span>·</span>
                <span>Portfolio</span>
                <span>·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pricing Slider ────────────────────────────────────────────────── */}
      <PricingSlider />

      {/* ─── Separator ───────────────────────────────────────────────────── */}
      <div id="configurator-section" className="w-full bg-background py-20 px-6 border-t border-border flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-8">
        <div>
          <p className="text-[9px] font-mono uppercase tracking-[0.4em] text-muted-foreground mb-3">Next Step</p>
          <h2
            className="font-syne text-3xl md:text-4xl font-black uppercase tracking-tight leading-none"
          >
            Configure Your Build
          </h2>
        </div>
        <p className="text-[11px] font-mono text-muted-foreground max-w-xs leading-relaxed md:text-right">
          Answer 5 quick questions and get an instant personalised price range — no email required.
        </p>
      </div>

      {/* ─── Configurator ────────────────────────────────────────────────── */}
      <Configurator />

      {/* ─── Footer ──────────────────────────────────────────────────────── */}
      <PricingFooter />
    </main>
  );
}

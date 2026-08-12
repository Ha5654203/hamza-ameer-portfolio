"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { footerLinks, socialLinks } from "./PricingConfig";

gsap.registerPlugin(ScrollTrigger);

export function PricingFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!footerRef.current) return;

    const cols = footerRef.current.querySelectorAll(".footer-col");
    const divider = footerRef.current.querySelector(".footer-divider");
    const copyright = footerRef.current.querySelector(".footer-copyright");

    gsap.set([...cols, divider, copyright].filter(Boolean), { opacity: 0, y: 40 });

    ScrollTrigger.create({
      trigger: footerRef.current,
      start: "top 85%",
      onEnter: () => {
        gsap.to(cols, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
        });
        gsap.to([divider, copyright].filter(Boolean), {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.4,
        });
      },
      once: true,
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-black text-white pt-16 md:pt-20 pb-8"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-12">
          {/* Brand column */}
          <div className="footer-col">
            <h2
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-4"
              style={{ fontFamily: "'Boldonse', Georgia, serif" }}
            >
              Muhammad Hamza
              <br />
              Ameer
            </h2>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/40 mt-4 max-w-xs leading-relaxed">
              Energy Engineering Researcher — Undergraduate at UET Peshawar.
            </p>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/40 mt-3">
              Chashma Barrage, Mianwali, Pakistan
            </p>
          </div>

          {/* Navigation column */}
          <div className="footer-col">
            <p className="text-[9px] font-mono uppercase tracking-[0.35em] text-white/40 mb-6">Navigate</p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold uppercase tracking-tight hover:opacity-60 transition-opacity duration-200 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + socials column */}
          <div className="footer-col">
            <p className="text-[9px] font-mono uppercase tracking-[0.35em] text-white/40 mb-6">Get In Touch</p>
            <a
              href="mailto:ha5654203@gmail.com"
              className="text-lg font-bold tracking-tight hover:opacity-60 transition-opacity duration-200 block mb-8"
            >
              ha5654203@gmail.com
            </a>
            <p className="text-[9px] font-mono uppercase tracking-[0.35em] text-white/40 mb-4">Community & Social</p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-200 border border-white/10 px-3 py-2 hover:border-white/40"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider h-px bg-white/10 mb-6" />

        {/* Copyright */}
        <div className="footer-copyright flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-white/30">
            © {new Date().getFullYear()} Muhammad Hamza Ameer — All rights reserved.
          </p>
          <p className="text-[9px] font-mono uppercase tracking-[0.25em] text-white/30">
            Energy Engineering Researcher — UET Peshawar
          </p>
        </div>
      </div>
    </footer>
  );
}

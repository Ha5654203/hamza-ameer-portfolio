"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import LanguageSwitcher from "@/components/widgets/language-switcher";
import ThemeSwitcher from "@/components/widgets/theme-switcher";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { useLanguage } from "@/providers/language-provider";
import { useLenis } from "@/providers/smooth-scroll-provider";
import { useTransition } from "@/providers/transition-provider";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

const svgWidth = 1131;
const svgHeight = 861;
const svgCenterX = svgWidth / 2;

const OPEN_HIDDEN = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,0 L${svgWidth},0 Z`;
const OPEN_BULGE = `M${svgWidth},345 Q${svgCenterX},620 0,345 L0,0 L${svgWidth},0 Z`;
const OPEN_FULL = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,0 L${svgWidth},0 Z`;
const CLOSE_START = `M${svgWidth},0 Q${svgCenterX},0 0,0 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
const CLOSE_BULGE = `M${svgWidth},350 Q${svgCenterX},130 0,350 L0,${svgHeight} L${svgWidth},${svgHeight} Z`;
const CLOSE_HIDDEN = `M${svgWidth},${svgHeight} Q${svgCenterX},${svgHeight} 0,${svgHeight} L0,${svgHeight} L${svgWidth},${svgHeight} Z`;

export default function Navbar() {
  const { dict, language, content } = useLanguage();
  const lenis = useLenis();
  const pathname = usePathname();
  const { navigate } = useTransition();

  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const dummyRef = useRef<HTMLDivElement>(null);

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const splitsRef = useRef<SplitType[]>([]);

  const [dimensions, setDimensions] = useState({
    screenWidth: 1920,
    containerWidth: 1280,
    scrollHeight: 800,
  });

  const { scrollY } = useScroll();

  const bgOpacity = useTransform(scrollY, [0, dimensions.scrollHeight], [0, 1]);
  const backdropBlur = useTransform(scrollY, [0, dimensions.scrollHeight], [0, 16]);
  const backdropFilter = useMotionTemplate`blur(${backdropBlur}px)`;

  const py = useTransform(scrollY, [0, dimensions.scrollHeight], [24, 12]);

  const startWidth = Math.max(dimensions.screenWidth, dimensions.containerWidth);
  const navMaxWidth = useTransform(scrollY, [0, dimensions.scrollHeight], [startWidth, dimensions.containerWidth]);

  const navLinks = useMemo(() => {
    const isComm = pathname.includes("/community") || pathname.includes("/pricing");
    return [
      { name: dict.nav.home, href: isComm ? `/${language}` : "#home" },
      { name: dict.nav.about, href: isComm ? `/${language}#about` : "#about" },
      { name: dict.nav.stack, href: isComm ? `/${language}#stack` : "#stack" },
      { name: dict.nav.projects, href: isComm ? `/${language}#projects` : "#projects" },
      { name: dict.nav.roadmap, href: isComm ? `/${language}#roadmap` : "#roadmap" },
      { name: "Certificates", href: isComm ? `/${language}#certificates` : "#certificates" },
      { name: dict.nav.contact, href: isComm ? `/${language}#contact` : "#contact" },
    ];
  }, [dict.nav, pathname, language]);

  // Set up SplitType and initialize GSAP positions inside useGSAP context
  useGSAP(() => {
    // Revert existing split references
    splitsRef.current.forEach((s) => s.revert());
    splitsRef.current = [];

    linkRefs.current.forEach((link) => {
      if (link) {
        const split = new SplitType(link, { types: "chars", charClass: "char" });
        splitsRef.current.push(split);
        
        // Hide characters initially
        gsap.set(split.chars, { opacity: 0, x: "150%" });
      }
    });

    // Hide info items initially
    gsap.set(".menu-info-item", { opacity: 0, y: 50 });
    gsap.set("#menu-path", { attr: { d: OPEN_HIDDEN } });
  }, [navLinks]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);
    const motionListener = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", motionListener);

    const updateDimensions = () => {
      setDimensions({
        screenWidth: window.innerWidth,
        scrollHeight: window.innerHeight,
        containerWidth: dummyRef.current ? dummyRef.current.getBoundingClientRect().width : 1280,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => {
      mediaQuery.removeEventListener("change", motionListener);
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  // Lock scrolling when menu is open
  useEffect(() => {
    const overflowVal = isOpen ? "hidden" : "";
    document.body.style.overflow = overflowVal;
    document.documentElement.style.overflow = overflowVal;

    if (isOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [isOpen, lenis]);

  // Keydown / Escape close listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleToggleMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isAnimating]);

  // Focus trapping inside active menu
  useEffect(() => {
    if (!isOpen) return;
    const focusableElements = menuRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button, input, textarea, [tabindex="0"]'
    );
    if (!focusableElements || focusableElements.length === 0) return;

    const firstEl = focusableElements[0];
    const lastEl = focusableElements[focusableElements.length - 1];

    firstEl.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          lastEl.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastEl) {
          firstEl.focus();
          e.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", handleTab);
    return () => window.removeEventListener("keydown", handleTab);
  }, [isOpen]);

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isComm = pathname.includes("/community") || pathname.includes("/pricing");
    if (isComm || !href.startsWith("#")) {
      return;
    }
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);

    if (elem || targetId === "home") {
      setTimeout(() => {
        let navbarHeight = 80;
        if (headerRef.current) {
          const currentHeight = headerRef.current.offsetHeight;
          const currentScroll = window.scrollY;
          const currentPy = currentScroll >= dimensions.scrollHeight
            ? 12
            : 24 - (currentScroll / dimensions.scrollHeight) * 12;
          const heightDifference = (currentPy - 12) * 2;
          navbarHeight = Math.max(currentHeight - heightDifference, 0);
        }

        const isDesktop = dimensions.screenWidth >= 1280;
        const isAboutOnDesktop = targetId === "about" && isDesktop;

        if (lenis) {
          lenis.start();
          lenis.scrollTo(targetId === "home" ? 0 : elem!, {
            offset: targetId === "home" ? 0 : isAboutOnDesktop ? 0 : -navbarHeight,
            duration: 1.5,
          });
        } else {
          if (targetId === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (elem) {
            const rect = elem.getBoundingClientRect();
            const offsetPosition = rect.top + window.scrollY - (isAboutOnDesktop ? 0 : navbarHeight);
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
        }
      }, 100);
    }
  }, [lenis, dimensions.scrollHeight, dimensions.screenWidth, pathname]);

  const handleToggleMenu = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    if (!isOpen) {
      setIsOpen(true);
      
      if (reduceMotion) {
        gsap.set("#menu-path", { attr: { d: OPEN_FULL } });
        gsap.set(".menu-info-item", { opacity: 1, y: 0 });
        const chars = splitsRef.current.flatMap((s) => s.chars);
        gsap.set(chars, { opacity: 1, x: "0%" });
        setIsAnimating(false);
      } else {
        const tl = gsap.timeline({
          onComplete: () => {
            setIsAnimating(false);
          }
        });

        // Bulge transition open
        tl.to("#menu-path", {
          duration: 0.5,
          attr: { d: OPEN_BULGE },
          ease: "power4.in"
        }).to("#menu-path", {
          duration: 0.5,
          attr: { d: OPEN_FULL },
          ease: "power4.out"
        });

        // Stagger contact info elements
        tl.to(".menu-info-item", {
          duration: 0.75,
          opacity: 1,
          y: 0,
          ease: "power3.out",
          stagger: 0.075
        }, "-=0.35");

        // Stagger navigation characters with elastic bounce
        const chars = splitsRef.current.flatMap((s) => s.chars);
        
        tl.to(chars, {
          duration: 1.5,
          x: "0%",
          ease: "elastic.out(1, 0.25)",
          stagger: 0.01
        }, 0.45);

        tl.to(chars, {
          duration: 0.75,
          opacity: 1,
          ease: "power2.out",
          stagger: 0.01
        }, 0.45);
      }
    } else {
      if (reduceMotion) {
        setIsOpen(false);
        gsap.set("#menu-path", { attr: { d: OPEN_HIDDEN } });
        const chars = splitsRef.current.flatMap((s) => s.chars);
        gsap.set(chars, { opacity: 0, x: "150%" });
        gsap.set(".menu-info-item", { opacity: 0, y: 50 });
        setIsAnimating(false);
      } else {
        // Timeline close animation
        gsap.set("#menu-path", { attr: { d: CLOSE_START } });

        const tl = gsap.timeline({
          onComplete: () => {
            setIsOpen(false);
            setIsAnimating(false);
            gsap.set("#menu-path", { attr: { d: OPEN_HIDDEN } });
            
            const chars = splitsRef.current.flatMap((s) => s.chars);
            gsap.set(chars, { opacity: 0, x: "150%" });
            gsap.set(".menu-info-item", { opacity: 0, y: 50 });
          }
        });

        const chars = splitsRef.current.flatMap((s) => s.chars);
        tl.to(chars, { duration: 0.3, opacity: 0 })
          .to(".menu-info-item", { duration: 0.3, opacity: 0 }, "<");

        // Bulge transition close
        tl.to("#menu-path", {
          duration: 0.5,
          attr: { d: CLOSE_BULGE },
          ease: "power3.in"
        }, "<").to("#menu-path", {
          duration: 0.5,
          attr: { d: CLOSE_HIDDEN },
          ease: "power3.out"
        });
      }
    }
  };

  const handleLinkMouseEnter = (idx: number) => {
    const split = splitsRef.current[idx];
    if (split && split.chars) {
      gsap.killTweensOf(split.chars);
      gsap.fromTo(split.chars,
        { x: "0%" },
        {
          duration: 1.2,
          x: "15%",
          ease: "elastic.out(1, 0.25)",
          stagger: 0.015,
          overwrite: "auto"
        }
      );
    }
  };

  const handleLinkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Unlock scrolling immediately so scroll animation starts
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    lenis?.start();

    handleToggleMenu(); // Close overlay menu
    
    if (href.startsWith("#")) {
      scrollToSection(e, href);
    } else {
      e.preventDefault();
      navigate(href);
    }
  }, [scrollToSection, navigate, isOpen, isAnimating, lenis]);

  return (
    <div>
      <motion.header
        ref={headerRef}
        style={{
          paddingTop: py,
          paddingBottom: py,
        }}
        className="fixed top-0 left-0 right-0 z-100 transition-colors duration-300"
      >
        <div ref={dummyRef} className="container invisible absolute pointer-events-none -z-50" />

        <motion.div
          style={{
            opacity: bgOpacity,
            backdropFilter,
            WebkitBackdropFilter: backdropFilter,
          }}
          className="absolute inset-0 bg-background/75 border-b border-border/40 -z-10 pointer-events-none"
        />

        <motion.nav
          style={{
            maxWidth: navMaxWidth,
          }}
          className="mx-auto px-container flex items-center justify-between w-full"
        >
          <Link
            href={pathname.includes("/community") ? `/${language}` : "#home"}
            onClick={(e) => handleLinkClick(e, pathname.includes("/community") ? `/${language}` : "#home")}
            className="relative z-110 flex items-center gap-3 group"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-foreground text-background font-black text-xs tracking-tighter shadow-md transition-transform duration-300 group-hover:scale-110">
              HA
            </span>
            <span className="text-lg sm:text-xl font-black tracking-tighter uppercase text-foreground transition-all duration-300 group-hover:opacity-70">
              HAMZA AMEER
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4 relative z-110">
            <a
              href="/Muhammad_Hamza_Ameer_CV.pdf"
              download="Muhammad_Hamza_Ameer_CV.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-foreground/30 bg-background/50 backdrop-blur-md text-[11px] font-mono tracking-wider uppercase font-bold text-foreground hover:bg-foreground hover:text-background transition-all duration-300 shadow-sm"
              title="Download Muhammad Hamza Ameer CV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>

            <LanguageSwitcher />
            <ThemeSwitcher />
            
            {/* Hamburger Trigger button */}
            <button
              onClick={handleToggleMenu}
              className="flex items-center justify-center cursor-pointer h-10 w-24 rounded-full border border-border/50 bg-background/50 backdrop-blur-md text-foreground transition-colors hover:bg-foreground hover:text-background focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Navigation Menu"
            >
              <div className="relative h-4 w-12 overflow-hidden uppercase font-mono text-[10px] tracking-widest font-bold">
                <motion.span
                  initial={{ y: 0 }}
                  animate={{ y: isOpen ? -30 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-0 top-0 w-full text-center"
                >
                  Menu
                </motion.span>
                <motion.span
                  initial={{ y: 30 }}
                  animate={{ y: isOpen ? 0 : 30 }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-0 top-0 w-full text-center text-primary dark:text-primary"
                >
                  Close
                </motion.span>
              </div>
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Fullscreen Overlay Menu */}
      <div
        ref={menuRef}
        className={cn(
          "fixed inset-0 h-screen w-screen z-90 overflow-hidden flex flex-col justify-center p-6 sm:p-8 md:p-16 pt-16 sm:pt-24 pb-6 sm:pb-12 md:pb-16 pointer-events-none transition-all duration-300",
          isOpen ? "pointer-events-auto" : ""
        )}
        aria-hidden={!isOpen}
        role="dialog"
        aria-label="Navigation menu options"
      >
        {/* Bulge path wipe SVG */}
        <svg
          viewBox="0 0 1131 861"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none -z-10 shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="bg-pattern-light" patternUnits="userSpaceOnUse" width="1131" height="861">
              <image href="/menu_bg_light.png" x="0" y="0" width="1131" height="861" preserveAspectRatio="none" />
            </pattern>
            <pattern id="bg-pattern-dark" patternUnits="userSpaceOnUse" width="1131" height="861">
              <image href="/menu_bg_dark.png" x="0" y="0" width="1131" height="861" preserveAspectRatio="none" />
            </pattern>
          </defs>
          <path id="menu-path" className="fill-[url(#bg-pattern-light)] dark:fill-[url(#bg-pattern-dark)]" d={OPEN_HIDDEN} />
        </svg>

        {/* Dynamic menu content */}
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-stretch gap-6 sm:gap-12 md:gap-8 relative z-10 flex-grow pt-16 sm:pt-24 pb-4 sm:pb-8">
          
          {/* Info column */}
          <div className="flex flex-col gap-5 text-left md:max-w-xs w-full pb-4 self-end">
            <p className="menu-info-item text-[10px] font-mono tracking-[0.25em] text-muted-foreground uppercase font-bold">
              Get in touch
            </p>
            <h3 className="menu-info-item text-lg md:text-xl font-bold tracking-tight text-foreground">
              <a href={`mailto:${content?.contact?.email || "ha5654203@gmail.com"}`} className="hover:underline">
                {content?.contact?.email || "ha5654203@gmail.com"}
              </a>
            </h3>
            <h3 className="menu-info-item text-xs md:text-sm font-mono text-muted-foreground uppercase tracking-widest leading-relaxed">
              Chashma Barrage, Mianwali, Pakistan
            </h3>

            <div className="flex flex-wrap gap-4 mt-2">
              <a
                href="https://wa.me/923012411381"
                target="_blank"
                rel="noopener noreferrer"
                className="menu-info-item text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/in/hamza-ameer-519318381?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="menu-info-item text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Links column */}
          <div className="flex flex-col items-start md:items-end justify-center gap-1 sm:gap-2 w-full md:w-auto pb-4 self-center pr-4 sm:pr-8 md:pr-12">
            {navLinks.map((link, idx) => (
              <Link
                key={link.name}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                onClick={(e) => handleLinkClick(e, link.href)}
                onMouseEnter={() => handleLinkMouseEnter(idx)}
                className="relative font-serif italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight uppercase font-medium text-foreground hover:opacity-60 transition-opacity duration-200 py-0.5 sm:py-1 block overflow-hidden whitespace-nowrap text-left md:text-right"
              >
                {link.name}
              </Link>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

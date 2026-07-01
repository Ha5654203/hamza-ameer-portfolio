"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, useAnimation } from "framer-motion";

interface TransitionContextProps {
  pending: boolean;
  navigate: (href: string) => Promise<void>;
}

const TransitionContext = createContext<TransitionContextProps | undefined>(undefined);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const path1Controls = useAnimation();
  const path2Controls = useAnimation();

  // SVG paths from study repo
  const PATH_1 = "M227.549 1818.76C227.549 1818.76 406.016 2207.75 569.049 2130.26C843.431 1999.85 -264.104 1002.3 227.549 876.262C552.918 792.849 773.647 2456.11 1342.05 2130.26C1885.43 1818.76 14.9644 455.772 760.548 137.262C1342.05 -111.152 1663.5 2266.35 2209.55 1972.76C2755.6 1679.18 1536.63 384.467 1826.55 137.262C2013.5 -22.1463 2209.55 381.262 2209.55 381.262";
  const PATH_2 = "M1661.28 2255.51C1661.28 2255.51 2311.09 1960.37 2111.78 1817.01C1944.47 1696.67 718.456 2870.17 499.781 2255.51C308.969 1719.17 2457.51 1613.83 2111.78 963.512C1766.05 313.198 427.949 2195.17 132.281 1455.51C-155.219 736.292 2014.78 891.514 1708.78 252.012C1437.81 -314.29 369.471 909.169 132.281 566.512C18.1772 401.672 244.781 193.012 244.781 193.012";

  // Check accessibility reduced motion preference
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Page entry: wipe away transition overlay
  useEffect(() => {
    if (reduceMotion) return;
    
    setShowOverlay(true);
    // Set initial full-cover state
    path1Controls.set({ pathLength: 1, strokeWidth: 700 });
    path2Controls.set({ pathLength: 1, strokeWidth: 700 });
    
    // Animate out (wipe away)
    Promise.all([
      path1Controls.start({
        pathLength: 0,
        strokeWidth: 200,
        transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] }
      }),
      path2Controls.start({
        pathLength: 0,
        strokeWidth: 200,
        transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1], delay: 0.08 }
      })
    ]).then(() => {
      setShowOverlay(false);
    });
  }, [pathname, reduceMotion, path1Controls, path2Controls]);

  const navigate = async (href: string) => {
    if (pending) return;
    
    if (reduceMotion) {
      router.push(href);
      return;
    }

    setPending(true);
    setShowOverlay(true);

    // Page exit: draw transition overlay to cover screen
    await Promise.all([
      path1Controls.start({
        pathLength: 1,
        strokeWidth: 700,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }),
      path2Controls.start({
        pathLength: 1,
        strokeWidth: 700,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 }
      })
    ]);

    router.push(href);
    setPending(false);
  };

  return (
    <TransitionContext.Provider value={{ pending, navigate }}>
      {children}
      {!reduceMotion && showOverlay && (
        <div className="fixed inset-0 z-200 pointer-events-none w-screen h-screen overflow-hidden">
          <svg
            viewBox="0 0 2453 2535"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-full text-black dark:text-black"
          >
            <motion.path
              d={PATH_1}
              stroke="currentColor"
              strokeLinecap="round"
              initial={{ pathLength: 0, strokeWidth: 200 }}
              animate={path1Controls}
            />
            <motion.path
              d={PATH_2}
              stroke="#121212"
              strokeLinecap="round"
              initial={{ pathLength: 0, strokeWidth: 200 }}
              animate={path2Controls}
            />
          </svg>
        </div>
      )}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error("useTransition must be used within a TransitionProvider");
  }
  return context;
}

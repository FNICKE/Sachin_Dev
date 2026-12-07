"use client";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Set after the first page has hydrated. The first page a visitor lands on is
// rendered visible straight away (no fade), so the server HTML isn't hidden
// behind opacity: 0 — that delayed Largest Contentful Paint, a Core Web Vitals
// ranking signal. Later in-app navigations still fade in.
let hasHydrated = false;

// Soft fade between pages. Opacity only — a transform here would break the
// fixed/pinned elements (GSAP pins, cursor preview) inside the page.
export default function Template({ children }) {
  const reduce = useReducedMotion();
  const fade = hasHydrated && !reduce;

  useEffect(() => {
    hasHydrated = true;
  }, []);

  return (
    <motion.div
      initial={fade ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, useReducedMotion } from "framer-motion";

export function MouseTrail() {
  const [mounted, setMounted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springConfig = { damping: 28, stiffness: 180, mass: 0.5 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);
    const touchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchDevice);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted || isTouchDevice || prefersReduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <motion.div
        className="absolute h-80 w-80 rounded-full bg-primary/12 dark:bg-primary/15 blur-[110px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          x: trailX,
          y: trailY,
          left: -160,
          top: -160,
        }}
      />
      <motion.div
        className="absolute h-3 w-3 rounded-full bg-primary/35 blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          x: mouseX,
          y: mouseY,
          left: -6,
          top: -6,
        }}
      />
    </div>
  );
}

"use client";

import {
  useRef,
  useState,
  useEffect,
  type ReactNode,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className, strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  useEffect(() => {
    setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

type SpotlightCardProps = HTMLAttributes<HTMLDivElement> & {
  tilt?: boolean;
};

export function SpotlightCard({
  children,
  className,
  tilt = false,
  onMouseMove,
  onMouseLeave,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      el.style.setProperty("--mouse-x", `${localX}px`);
      el.style.setProperty("--mouse-y", `${localY}px`);

      if (tilt && !prefersReduced && window.matchMedia("(pointer: fine)").matches) {
        const rotateX = ((localY - rect.height / 2) / (rect.height / 2)) * -4;
        const rotateY = ((localX - rect.width / 2) / (rect.width / 2)) * 4;
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el && tilt) {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transition: tilt ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" : undefined,
        ...style,
      }}
      className={cn(
        "spotlight-surface rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm transition-colors duration-300 hover:border-primary/35",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

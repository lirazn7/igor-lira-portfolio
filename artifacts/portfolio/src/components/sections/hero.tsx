"use client";

import { useRef, useLayoutEffect, useEffect, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/magnetic";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const [badgeIndex, setBadgeIndex] = useState(0);

  useEffect(() => {
    setBadgeIndex(0);
  }, [t.developer.roleBadges]);

  useEffect(() => {
    const badges = t.developer.roleBadges;
    if (!badges || badges.length <= 1) return;
    const timer = window.setInterval(() => {
      setBadgeIndex((prev) => (prev + 1) % badges.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [t.developer.roleBadges]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-badge", { opacity: 0, y: 24, duration: 0.7 })
        .from(".hero-greeting", { opacity: 0, y: 30, duration: 0.7 }, "-=0.45")
        .from(
          ".hero-name .char",
          {
            opacity: 0,
            y: 72,
            rotateX: -90,
            stagger: 0.038,
            duration: 0.85,
          },
          "-=0.4"
        )
        .from(".hero-role-wrap", { opacity: 0, y: 24, duration: 0.65 }, "-=0.35")
        .from(".hero-tagline", { opacity: 0, y: 24, duration: 0.65 }, "-=0.35")
        .from(".hero-cta-group", { opacity: 0, y: 24, duration: 0.6 }, "-=0.3")
        .from(".hero-scroll", { opacity: 0, y: 16, duration: 0.55 }, "-=0.15");

      gsap.to(".hero-orb-1", {
        x: 70,
        y: -45,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-2", {
        x: -60,
        y: 55,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orb-3", {
        scale: 1.25,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nameChars = t.developer.name.split("");
  const activeRoleBadge = t.developer.roleBadges[badgeIndex] ?? t.developer.role;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] flex items-center py-16 md:py-28 overflow-hidden"
    >
      {/* Architectural grid + ambient aurora */}
      <div className="bg-grid-architectural pointer-events-none absolute inset-0 -z-20" />
      <div className="hero-orb-1 pointer-events-none absolute top-14 left-[8%] w-72 h-72 md:w-96 md:h-96 bg-primary/16 rounded-full blur-[110px] -z-10" />
      <div className="hero-orb-2 pointer-events-none absolute bottom-12 right-[8%] w-80 h-80 md:w-[28rem] md:h-[28rem] bg-violet-500/14 rounded-full blur-[120px] -z-10" />
      <div className="hero-orb-3 pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-cyan-500/8 rounded-full blur-[130px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status + Location pills */}
          <div className="hero-badge flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {siteConfig.developer.available && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/25 bg-primary/8 backdrop-blur-sm text-xs sm:text-sm font-medium text-foreground shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {t.hero.available}
              </div>
            )}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/80 bg-card/60 backdrop-blur-sm text-xs sm:text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              {t.hero.locationLabel}
            </div>
          </div>

          <p className="hero-greeting font-mono text-sm md:text-base uppercase tracking-[0.2em] text-muted-foreground mb-3">
            {t.hero.greeting}
          </p>

          <h1
            className="hero-name text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-5 perspective-[1000px]"
            aria-label={t.developer.name}
          >
            {nameChars.map((char, i) => (
              <span
                key={i}
                className="char inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
            <span className="char inline-block text-primary">.</span>
          </h1>

          {/* Kinetic Role + Rotating Specialty Pill */}
          <div className="hero-role-wrap flex flex-col items-center justify-center gap-3 mb-6">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient-brand">
              {t.developer.role}
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border border-border/80 bg-card/75 backdrop-blur-md shadow-sm min-h-[2.25rem] overflow-hidden">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
              <div className="relative h-5 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRoleBadge}
                    initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-xs sm:text-sm font-medium text-foreground/90 whitespace-nowrap"
                  >
                    {activeRoleBadge}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <p className="hero-tagline text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.developer.tagline}
          </p>

          {/* Magnetic CTA bar */}
          <div className="hero-cta-group flex flex-wrap items-center justify-center gap-3.5 mb-12">
            <Magnetic>
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group rounded-xl px-7 font-semibold h-12 shadow-md shadow-primary/20 gap-2"
                )}
              >
                {t.hero.ctaPrimary}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "rounded-xl px-7 font-semibold h-12 bg-background/70 backdrop-blur-sm hover:border-primary/40"
                )}
              >
                {t.hero.ctaSecondary}
              </a>
            </Magnetic>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.35}>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm hover:bg-muted hover:border-primary/40 transition-colors group"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border/80 bg-card/70 backdrop-blur-sm hover:bg-muted hover:border-primary/40 transition-colors group"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="hero-scroll mt-8">
            <a
              href="#about"
              className="group inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="font-mono text-xs tracking-wider uppercase">{t.hero.scroll}</span>
              <span className="inline-flex h-8 w-5 items-start justify-center rounded-full border border-border p-1 group-hover:border-primary/50 transition-colors">
                <motion.span
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
              </span>
              <ArrowDown className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

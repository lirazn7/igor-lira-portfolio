"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageToggle } from "@/components/ui/language-toggle";

type NavKey = (typeof siteConfig.mainNav)[number]["key"];

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.mainNav.map((item) => item.key);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavKey);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLabels: Record<NavKey, string> = {
    about: t.nav.about,
    experience: t.nav.experience,
    projects: t.nav.projects,
    skills: t.nav.skills,
    contact: t.nav.contact,
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-primary via-violet-500 to-cyan-400"
      />

      <header className="sticky top-0 z-50 w-full px-3 sm:px-4 pt-2 sm:pt-3 transition-all duration-300">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mx-auto flex h-14 sm:h-16 items-center justify-between gap-3 px-4 sm:px-5 transition-all duration-300",
            scrolled
              ? "max-w-5xl rounded-2xl border border-border/80 bg-background/80 shadow-lg shadow-black/5 dark:shadow-black/25 backdrop-blur-xl"
              : "container rounded-2xl border border-transparent bg-background/60 backdrop-blur-md"
          )}
        >
          <div className="flex items-center gap-4 lg:gap-8 min-w-0">
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-1.5 shrink-0"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/12 text-primary font-mono text-sm font-bold border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                IL
              </span>
              <span className="font-bold text-lg tracking-tight">
                {t.developer.name.split(" ")[0]}
                <span className="text-primary">.</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {siteConfig.mainNav.map((item) => {
                const isActive = activeSection === item.key;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative isolate px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 z-0 rounded-full bg-primary/14 border border-primary/30"
                      />
                    )}
                    <span className="relative z-10">{navLabels[item.key]}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border hover:bg-muted hover:border-primary/30 transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "hidden md:inline-flex rounded-xl font-semibold shadow-sm shadow-primary/20"
              )}
            >
              {t.nav.contactCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center w-9 h-9 rounded-lg border border-border hover:bg-muted transition-colors"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden mx-auto mt-2 max-w-5xl rounded-2xl border border-border/80 bg-background/95 p-4 shadow-xl backdrop-blur-xl"
            >
              <nav className="flex flex-col gap-1">
                {siteConfig.mainNav.map((item) => {
                  const isActive = activeSection === item.key;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/12 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <span>{navLabels[item.key]}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </a>
                  );
                })}
              </nav>
              <div className="mt-3 pt-3 border-t border-border/60 flex items-center gap-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "flex-1 rounded-xl font-semibold"
                  )}
                >
                  {t.nav.contactCta}
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-border hover:bg-muted transition-colors"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import { User2 } from "lucide-react";
import { siteConfig, type TechItem } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { TechLogo } from "@/components/ui/tech-logos";
import { SpotlightCard } from "@/components/ui/magnetic";

function TechMarqueeRow({
  items,
  direction,
}: {
  items: TechItem[];
  direction: "left" | "right";
}) {
  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-track relative flex overflow-hidden py-1.5"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div
        className={
          direction === "left"
            ? "animate-marquee-left flex w-max shrink-0 gap-3 pr-3"
            : "animate-marquee-right flex w-max shrink-0 gap-3 pr-3"
        }
      >
        {duplicated.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border/80 bg-card/85 hover:border-primary/45 hover:bg-primary/5 transition-all duration-300 shadow-xs"
          >
            {tech.logo && (
              <TechLogo
                id={tech.logo}
                className="size-5 shrink-0 transition-transform duration-300 group-hover:scale-115"
              />
            )}
            <span className="text-sm font-medium whitespace-nowrap">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const { t } = useI18n();

  const midpoint = Math.ceil(siteConfig.techStack.length / 2);
  const firstRow = siteConfig.techStack.slice(0, midpoint);
  const secondRow = siteConfig.techStack.slice(midpoint);

  return (
    <section id="about" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Bio narrative */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/8 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
                <User2 className="w-3.5 h-3.5" />
                {t.about.eyebrow}
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                {t.about.title}
              </h2>

              <SpotlightCard className="p-6 sm:p-8">
                <p className="relative z-10 text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {t.about.description}
                </p>
              </SpotlightCard>
            </motion.div>

            {/* Bento Stats */}
            <div className="lg:col-span-5 lg:pt-14">
              <div className="grid grid-cols-2 gap-4">
                {t.about.highlights.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <SpotlightCard
                      tilt
                      className="p-5 sm:p-6 text-center flex flex-col items-center justify-center min-h-[124px]"
                    >
                      <div className="relative z-10 font-display text-3xl sm:text-4xl font-extrabold text-gradient-brand mb-1.5">
                        {item.value}
                      </div>
                      <div className="relative z-10 font-mono text-xs sm:text-sm text-muted-foreground">
                        {item.label}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Infinite Dual-Track Tech Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-14 pt-10 border-t border-border/60"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground text-center mb-6">
              {t.about.technologies}
            </p>
            <div className="space-y-3">
              <TechMarqueeRow items={firstRow} direction="left" />
              <TechMarqueeRow items={secondRow} direction="right" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

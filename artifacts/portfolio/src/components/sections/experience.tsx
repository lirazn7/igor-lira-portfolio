"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, ExternalLink, GraduationCap, Layers } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import type { TimelineEntry } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import { Magnetic, SpotlightCard } from "@/components/ui/magnetic";

function TimelineNode({ entry }: { entry: TimelineEntry }) {
  const Icon = entry.type === "work" ? Briefcase : GraduationCap;
  return (
    <div
      className={cn(
        "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-background shadow-xs transition-transform duration-300 group-hover:scale-110",
        entry.current
          ? "border-primary text-primary ring-4 ring-primary/12"
          : "border-border text-muted-foreground"
      )}
    >
      <Icon className="h-4 w-4" />
    </div>
  );
}

export function Experience() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<"all" | "work" | "education">("all");
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 60%"],
  });

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredEntries = t.experience.timeline.filter((entry) =>
    activeTab === "all" ? true : entry.type === activeTab
  );

  const tabs: { id: "all" | "work" | "education"; label: string }[] = [
    { id: "all", label: `${t.experience.work} & ${t.experience.education}` },
    { id: "work", label: t.experience.work },
    { id: "education", label: t.experience.education },
  ];

  return (
    <section id="experience" className="relative py-20 md:py-28 bg-muted/25">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/8 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            {t.experience.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.experience.title}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            {t.experience.subtitle}
          </p>

          {/* Segmented Filter */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border/80 bg-card/80 p-1.5 backdrop-blur-sm">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative isolate px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors",
                    active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="experience-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-xl bg-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div ref={timelineRef} className="relative max-w-3xl mx-auto">
          {/* Base rail + Scroll-linked glowing beam */}
          <div className="absolute left-[21px] top-4 bottom-4 w-[2px] bg-border/70 rounded-full" />
          <motion.div
            style={{ scaleY: beamScaleY }}
            className="absolute left-[21px] top-4 bottom-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-primary via-violet-500 to-cyan-400 shadow-[0_0_12px_var(--primary)]"
          />

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredEntries.map((entry) => (
                <motion.div
                  layout
                  key={`${entry.type}-${entry.title}-${entry.organization}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex gap-4 sm:gap-6 items-start"
                >
                  <TimelineNode entry={entry} />

                  <SpotlightCard className="flex-1 p-5 sm:p-6">
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-xs text-muted-foreground">
                          {entry.period}
                        </span>
                        {entry.current && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/12 text-primary border border-primary/20">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            {entry.type === "work"
                              ? t.experience.current
                              : t.experience.inProgress}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                        {entry.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                        <span className="text-sm font-semibold text-primary">
                          {entry.organization}
                        </span>
                        {entry.location && (
                          <span className="text-xs text-muted-foreground">
                            · {entry.location}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {entry.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-12 text-center">
            <Magnetic>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border/80 bg-card hover:bg-muted hover:border-primary/40 transition-all text-sm font-semibold shadow-xs"
              >
                <ExternalLink className="h-4 w-4 text-primary" />
                {t.experience.linkedinFull}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

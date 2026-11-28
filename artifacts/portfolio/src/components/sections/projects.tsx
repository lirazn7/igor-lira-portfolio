"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, FolderGit2, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { ProjectCategory } from "@/lib/i18n/translations";
import { getProjectCover } from "@/config/project-covers";
import { GitHubIcon } from "@/components/ui/icons";
import { SpotlightCard } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

type FilterId = "all" | ProjectCategory;

export function Projects() {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const filterOptions: { id: FilterId; label: string; count: number }[] = [
    { id: "all", label: t.projects.filters.all, count: t.projects.items.length },
    {
      id: "pwa",
      label: t.projects.filters.pwa,
      count: t.projects.items.filter((p) => p.category === "pwa").length,
    },
    {
      id: "ai",
      label: t.projects.filters.ai,
      count: t.projects.items.filter((p) => p.category === "ai").length,
    },
    {
      id: "backend",
      label: t.projects.filters.backend,
      count: t.projects.items.filter((p) => p.category === "backend").length,
    },
    {
      id: "web",
      label: t.projects.filters.web,
      count: t.projects.items.filter((p) => p.category === "web").length,
    },
  ];

  const visibleProjects =
    activeFilter === "all"
      ? t.projects.items
      : t.projects.items.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/8 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            {t.projects.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.projects.title}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {filterOptions.map((opt) => {
              const isActive = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={cn(
                    "relative isolate inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors border",
                    isActive
                      ? "border-primary text-primary-foreground"
                      : "border-border/80 bg-card/70 text-muted-foreground hover:text-foreground hover:border-primary/35"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-full bg-primary shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                  <span
                    className={cn(
                      "relative z-10 font-mono text-[11px] px-1.5 py-0.5 rounded-full",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive 3D Tilt + Spotlight Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const cover = getProjectCover(project.github);

              return (
                <motion.div
                  layout
                  key={project.github}
                  initial={{ opacity: 0, y: 32, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard
                    tilt
                    className={cn(
                      "group h-full flex flex-col overflow-hidden shadow-xs hover:shadow-xl transition-shadow duration-500",
                      project.featured && "ring-1 ring-primary/20"
                    )}
                  >
                    {/* Cover Showcase */}
                    <div
                      className={cn(
                        "h-52 sm:h-56 relative overflow-hidden border-b border-border/60",
                        !cover && "bg-gradient-to-br flex items-center justify-center",
                        !cover && project.gradient
                      )}
                    >
                      {cover ? (
                        <>
                          <img
                            src={cover}
                            alt={project.title}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10 group-hover:from-black/50 transition-colors duration-500" />
                        </>
                      ) : (
                        <>
                          <div className="bg-grid-architectural absolute inset-0 opacity-35" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                          <div className="relative z-10 flex flex-col items-center gap-2 text-white/85">
                            <Code2 className="w-10 h-10 opacity-75 transition-transform duration-500 group-hover:scale-110" />
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/75">
                              {project.tags[0]}
                            </span>
                          </div>
                          <span className="font-display text-7xl font-black text-white/12 select-none absolute bottom-2 right-4">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </>
                      )}

                      {/* Top Overlay Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                        {project.badge ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-black/65 text-white backdrop-blur-md border border-white/15 shadow-sm">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            {project.badge}
                          </span>
                        ) : (
                          <span />
                        )}

                        {project.live && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-500/20 text-emerald-200 backdrop-blur-md border border-emerald-400/30">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            LIVE
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="relative z-10 p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold mb-2.5 group-hover:text-primary transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-primary/8 text-primary border border-primary/15 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Footer */}
                      <div className="flex items-center gap-2.5 pt-4 border-t border-border/60">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border border-border bg-muted/60 hover:bg-muted hover:border-primary/35 text-foreground transition-all"
                          aria-label={`${t.projects.codeLabel} — ${project.title}`}
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          {t.projects.codeLabel}
                        </a>

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:opacity-95 shadow-sm shadow-primary/20 transition-all ml-auto"
                            aria-label={`${t.projects.liveLabel} — ${project.title}`}
                          >
                            {t.projects.liveLabel}
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

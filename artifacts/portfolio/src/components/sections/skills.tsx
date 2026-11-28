"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Cpu,
  Database,
  HelpCircle,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { SpotlightCard } from "@/components/ui/magnetic";

const skillIcons: Record<string, LucideIcon> = {
  Server,
  Smartphone,
  Database,
  Sparkles,
  Monitor,
  Cloud,
};

export function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="relative py-20 md:py-28 bg-muted/25">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/8 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            {t.skills.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.skills.title}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {t.skills.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {t.skills.items.map((skill, index) => {
            const Icon = skillIcons[skill.icon] ?? HelpCircle;

            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard
                  tilt
                  className="group p-6 h-full flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-primary/12 border border-primary/20 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-2.5 group-hover:text-primary transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {skill.description}
                    </p>
                  </div>

                  {skill.highlights && skill.highlights.length > 0 && (
                    <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-border/60">
                      {skill.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

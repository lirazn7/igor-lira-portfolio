"use client";

import { ArrowUp, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

const socialLinks = [
  { icon: GitHubIcon, href: siteConfig.links.github, label: "GitHub" },
  { icon: LinkedInIcon, href: siteConfig.links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: siteConfig.links.email, label: "Email" },
];

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/12 text-primary font-mono text-xs font-bold border border-primary/20">
                IL
              </span>
              <p className="font-bold text-lg">{t.developer.name}</p>
            </div>
            <p className="text-sm text-muted-foreground">{t.footer.copyright}</p>
          </div>

          <div className="flex items-center gap-2.5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border/80 bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}

            <a
              href="#"
              aria-label={t.footer.backToTop}
              title={t.footer.backToTop}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border/80 bg-background hover:border-primary/40 hover:text-primary transition-all duration-300 ml-1"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

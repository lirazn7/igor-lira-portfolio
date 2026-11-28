"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Magnetic, SpotlightCard } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "success" | "error" | "errorConfig";

export function Contact() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [copied, setCopied] = useState(false);

  const socials = [
    { icon: GitHubIcon, href: siteConfig.links.github, label: "GitHub" },
    { icon: LinkedInIcon, href: siteConfig.links.linkedin, label: "LinkedIn" },
    { icon: Mail, href: siteConfig.links.email, label: "Email" },
  ];

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.links.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = siteConfig.links.email;
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, honeypot }),
      });

      await response.json();

      if (response.status === 503) {
        setStatus("errorConfig");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
    } catch {
      setStatus("error");
    }
  }

  const statusMessage =
    status === "success"
      ? t.contact.success
      : status === "errorConfig"
        ? t.contact.errorConfig
        : status === "error"
          ? t.contact.error
          : null;

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 max-w-5xl mx-auto items-start">
          {/* Left Pitch & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/8 text-primary font-mono text-xs font-semibold uppercase tracking-wider mb-4">
              <MessageSquare className="w-3.5 h-3.5" />
              {t.contact.eyebrow}
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              {t.contact.title}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed">
              {t.contact.description}
            </p>

            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
              {t.contact.connect}
            </p>
            <div className="flex gap-3 mb-8">
              {socials.map(({ icon: Icon, href, label }) => (
                <Magnetic key={label} strength={0.32}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-2xl border border-border/80 bg-card hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-xs"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="rounded-2xl border border-border/80 bg-muted/35 p-4">
              <p className="text-xs text-muted-foreground mb-2">
                {t.contact.emailDirect}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={siteConfig.links.email}
                  className="font-mono text-sm text-primary font-medium hover:underline break-all"
                >
                  {siteConfig.links.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:border-primary/40 text-xs font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {t.contact.emailCopied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <form className="relative z-10 grid gap-4" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">{t.contact.name}</Label>
                    <Input
                      id="name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      required
                      minLength={2}
                      maxLength={100}
                      disabled={status === "loading"}
                      className="rounded-xl bg-background/70"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">{t.contact.email}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      required
                      maxLength={254}
                      disabled={status === "loading"}
                      className="rounded-xl bg-background/70"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="message">{t.contact.message}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    rows={5}
                    required
                    minLength={10}
                    maxLength={5000}
                    disabled={status === "loading"}
                    className="rounded-xl bg-background/70 resize-y"
                  />
                </div>

                {/* Honeypot anti-spam */}
                <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {statusMessage && (
                  <div
                    className={cn(
                      "flex items-start gap-2 rounded-xl border p-3 text-sm",
                      status === "success"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "border-destructive/30 bg-destructive/10 text-destructive"
                    )}
                    role="alert"
                  >
                    {status === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl font-semibold gap-2 shadow-sm shadow-primary/20"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {status === "loading" ? t.contact.submitting : t.contact.submit}
                </Button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

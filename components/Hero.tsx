"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import {
  heroHighlights,
  introduction,
  profile,
} from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

function HighlightChip({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`card-surface px-3 py-2.5 text-center shadow-lg sm:px-4 ${className ?? ""}`}>
      <p className="text-xs font-medium uppercase tracking-wider text-muted">
        {label}
      </p>
      <p className="mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
        {value}
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-24">
      <div className="container-main">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-sm text-muted"
            >
              <Sparkles size={14} className="text-accent" />
              Available for opportunities
            </motion.div>

            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-2 text-sm font-medium uppercase tracking-widest text-accent"
            >
              {profile.title}
            </motion.p>

            <motion.h1
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{profile.name.split(" ")[0]}</span>
              <br />
              Rathod
            </motion.h1>

            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-lg font-semibold text-foreground/90 sm:text-xl lg:text-2xl"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {introduction}
            </motion.p>

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <Link href="/projects" className="btn-primary w-full sm:w-auto">
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn-secondary w-full sm:w-auto">
                Contact Me
              </Link>
            </motion.div>

            <motion.div
              custom={6}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 flex items-center gap-2 text-sm text-muted"
            >
              <MapPin size={16} className="text-accent" />
              {profile.location}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto flex w-full max-w-sm flex-col items-center sm:max-w-md lg:max-w-none"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-2 border-accent/30 bg-surface shadow-[0_0_60px_rgba(6,182,212,0.15)] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={profile.name}
                    width={288}
                    height={288}
                    className="h-full w-full rounded-full object-cover"
                    priority
                  />
                ) : (
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-5xl font-bold gradient-text sm:text-6xl lg:text-7xl">
                    {profile.initials}
                  </span>
                )}
              </div>

              {heroHighlights.map((item, index) => {
                const positions = [
                  "absolute -left-4 top-8 xl:-left-8",
                  "absolute -right-2 bottom-16 xl:-right-6",
                  "absolute -bottom-2 left-1/2 -translate-x-1/2 xl:bottom-0",
                ];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    className={`${positions[index]} hidden lg:block`}
                  >
                    <HighlightChip label={item.label} value={item.value} />
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-6 grid w-full grid-cols-3 gap-2 sm:gap-3 lg:hidden"
            >
              {heroHighlights.map((item) => (
                <HighlightChip
                  key={item.label}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

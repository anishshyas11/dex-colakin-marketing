"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hero } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-28 pt-40">
      <div className="glow pointer-events-none absolute inset-0" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.25em] text-indigo-300">{hero.eyebrow}</p>
        <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl">{hero.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{hero.subtitle}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={hero.primary.href} className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400">
            {hero.primary.label} <ArrowRight size={18} />
          </a>
          <a href={hero.secondary.href} className="rounded-full border border-white/15 px-6 py-3 font-medium hover:bg-white/5">
            {hero.secondary.label}
          </a>
        </div>
      </motion.div>
    </section>
  );
}

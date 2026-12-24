"use client";
import { motion } from "framer-motion";
import { steps } from "../data";

export default function HowItWorks() {
  return (
    <section id="how" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">How DeX works</h2>
        <motion.div
          className="relative mt-14 grid gap-8 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.6 }}
        >
          {/* line that draws across the steps */}
          <motion.span
            className="absolute -top-5 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#6CB6FF] to-[#FBBC14]"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                show: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <motion.span
                className="inline-block text-5xl font-bold text-[#6CB6FF]"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8 }}
              >
                0{i + 1}
              </motion.span>
              <h3 className="mt-2 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
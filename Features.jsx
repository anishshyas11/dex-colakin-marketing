"use client";
import { motion } from "framer-motion";
import { features } from "../data";

export default function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">One platform for the whole delivery team</h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-indigo-400/40">
              <f.icon className="mb-4 text-indigo-300" size={26} />
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

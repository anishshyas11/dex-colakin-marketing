"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { contact } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mx-auto max-w-4xl rounded-3xl border border-indigo-400/20 bg-gradient-to-b from-indigo-500/10 to-transparent p-12 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">{contact.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-400">{contact.text}</p>
        
      {contact.email && (<a href={`mailto:${contact.email}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400"><Mail size={18} /> {contact.email}</a>)}
      </motion.div>
    </section>
  );
}

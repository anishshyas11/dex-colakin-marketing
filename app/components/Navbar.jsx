"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07070d]/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-lg font-semibold text-white"><img src="/colakin-logo.png" alt="Colakin" className="mr-3 inline-block h-8 w-auto rounded bg-white px-2 py-1" />DeX</a>
        <nav className="hidden gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-slate-400 hover:text-white">{n.label}</a>
          ))}
        </nav>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 px-6 py-4 md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 text-slate-300">{n.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}


import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <nav className="container-width flex h-[76px] items-center justify-between">
        <a href="#home" className="font-display text-lg font-extrabold tracking-tight text-ink">
          talha<span className="text-indigo-600">.</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => <a className="nav-link text-sm font-semibold" href={href} key={label}>{label}</a>)}
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
        <button aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg border border-slate-200 p-2 text-ink md:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
        <div className="container-width flex flex-col gap-4">
          {links.map(([label, href]) => <a onClick={() => setOpen(false)} className="py-1 text-sm font-semibold text-slate-600" href={href} key={label}>{label}</a>)}
          <a onClick={() => setOpen(false)} href={`mailto:${profile.email}`} className="font-semibold text-indigo-700">Email me ↗</a>
        </div>
      </div>}
    </header>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HalftonePortrait } from './HalftonePortrait';

export const Hero: React.FC = () => (
  <section id="home" className="hero-composition relative flex min-h-[calc(100svh-2px)] flex-col justify-center py-14 md:py-20">
    <div className="hero-coordinate absolute right-0 top-16 hidden font-mono text-[10px] tracking-[.3em] text-zinc-600 md:block">FIELD NOTES / 001</div>
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="hero-index mb-10 flex items-center justify-between border-y border-zinc-800 py-3 font-mono text-[10px] uppercase tracking-[.22em] text-zinc-500 md:mb-14">
      <span><b className="mr-3 text-lime-300">[ 00 ]</b> Portfolio index / Cebu, Philippines</span>
      <span className="hidden sm:inline">Portfolio · 2026</span>
    </motion.div>

    <div className="hero-grid relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_.75fr] lg:gap-5">
      <div className="hero-copy relative z-10">
        <motion.p initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .45, delay: .1 }} className="mb-5 font-mono text-xs uppercase tracking-[.2em] text-lime-300">
          Computer science student <span className="text-zinc-600">/</span> developer
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .14 }} className="hero-name max-w-[950px] font-bold leading-[.82] tracking-[-.075em] text-zinc-100">
          Janelie<br /><span className="hero-name-outline">Blanco</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5, delay: .35 }} className="mt-9 grid max-w-2xl grid-cols-1 gap-7 sm:grid-cols-[110px_1fr]">
          <span className="font-mono text-[10px] uppercase tracking-[.18em] text-zinc-600">A short intro<br />// 001</span>
          <div className="space-y-3 text-sm leading-7 text-zinc-400 md:text-base">
            <p>I'm a Computer Science student and aspiring Full-Stack & AI Engineer. I build web apps and AI-powered tools, and lately I'm diving into how to make them feel fast, smooth, and fun to use.</p>
            <p>Every project I make teaches me something new. I love turning ideas into working products, and I want to grow alongside engineers who care about building things well.</p>
          </div>
        </motion.div>
        <div className="mt-8 flex flex-wrap gap-3 pl-0 sm:pl-[137px]">
          <a href="#projects" className="hero-action hero-action-primary group"><span>Explore work</span><ArrowDown size={15} className="transition-transform group-hover:translate-y-1" /></a>
          <a href="#contact" className="hero-action group"><span>Get in touch</span><ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, scale: .96, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .7, delay: .2 }} className="hero-portrait-wrap relative mx-auto w-full max-w-[390px] lg:mr-2 lg:mt-20">
        <span className="hero-portrait-index absolute -left-7 top-0 z-10 font-mono text-[10px] tracking-widest text-lime-300">FIG. 01</span>
        <div className="hero-portrait-frame relative border border-zinc-700 bg-[#090909] p-2">
          <div className="hero-portrait-image relative aspect-[4/5] overflow-hidden bg-black">
            <HalftonePortrait src="/profile-transparent.png" alt="Janelie Sayson Blanco" className="h-full w-full" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,.035)_50%)] bg-[length:100%_5px] opacity-50" />
            <span className="hero-crosshair hero-crosshair-one" aria-hidden="true">+</span><span className="hero-crosshair hero-crosshair-two" aria-hidden="true">+</span>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 px-2 pt-3 font-mono text-[9px] uppercase tracking-[.18em] text-zinc-500"><span>Halftone portrait</span><span className="text-lime-300">Signal / 001</span></div>
        </div>
        <div className="hero-portrait-caption mt-3 flex justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-600"><span>Digital study</span><span>Origin: Cebu, PH</span></div>
      </motion.div>
      <span className="hero-vertical-note absolute bottom-5 right-0 hidden font-mono text-[9px] uppercase tracking-[.3em] text-zinc-700 xl:block">Scroll to inspect ↓</span>
    </div>
  </section>
);

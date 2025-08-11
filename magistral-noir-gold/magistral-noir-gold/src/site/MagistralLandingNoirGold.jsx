import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Star, ChevronRight, Play, Github, Check, ArrowUpRight } from "lucide-react";

const UIButton = ({ as: Tag = "button", className = "", children, ...props }) => (
  <Tag
    className={
      "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold tracking-tight " +
      "bg-gradient-to-tr from-amber-400 to-yellow-300 text-black hover:brightness-110 transition-colors shadow-sm shadow-amber-500/20 " +
      className
    }
    {...props}
  >
    {children}
  </Tag>
);

const Magnetic = ({ strength = 20, children, className = "", ...props }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        setPos({ x: x / strength, y: y / strength });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      className={"transition-transform duration-150 will-change-transform " + className}
      {...props}
    >
      {children}
    </div>
  );
};

const TiltCard = ({ children, className = "", glow = true }) => {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / rect.height) * -6;
        const ry = ((x - rect.width / 2) / rect.width) * 6;
        const gX = (x / rect.width) * 100;
        const gY = (y / rect.height) * 100;
        setStyle({
          transform: `rotateX(${rx}deg) rotateY(${ry}deg)`,
          background: glow
            ? `radial-gradient(600px circle at ${gX}% ${gY}%, rgba(250,204,21,0.10), transparent 40%)`
            : undefined,
        });
      }}
      onMouseLeave={() => setStyle({ transform: "rotateX(0deg) rotateY(0deg)" })}
      className={
        "group relative rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur " +
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_10px_30px_-10px_rgba(0,0,0,0.6)] " +
        "transition-transform duration-200 will-change-transform " +
        className
      }
      style={style}
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-amber-500/15" />
      {children}
    </div>
  );
};

const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-black/40">
          <a href="#" className="flex items-center gap-2 text-white">
            <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-yellow-300 to-amber-500" />
            <span className="text-sm font-semibold tracking-tight">Magistral</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a className="hover:text-white" href="#features">Features</a>
            <a className="hover:text-white" href="#showcase">Showcase</a>
            <a className="hover:text-white" href="#pricing">Pricing</a>
            <a className="hover:text-white" href="#faq">FAQ</a>
          </nav>
          <Magnetic>
            <UIButton className="hidden md:inline-flex">
              Get Started <ArrowRight size={16} />
            </UIButton>
          </Magnetic>
          <button className="inline-flex md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            <ChevronRight className={`transition-transform ${open ? "rotate-90" : ""}`} />
          </button>
        </div>
        {open && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-black/70 p-4 text-sm text-zinc-300 backdrop-blur md:hidden">
            <a className="block py-2" href="#features">Features</a>
            <a className="block py-2" href="#showcase">Showcase</a>
            <a className="block py-2" href="#pricing">Pricing</a>
            <a className="block py-2" href="#faq">FAQ</a>
            <div className="pt-3">
              <UIButton className="w-full justify-center">Get Started</UIButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-gradient-to-tr from-yellow-300/20 via-yellow-100/5 to-transparent blur-3xl" />
        <div className="absolute left-[10%] top-[30%] h-72 w-72 rounded-full bg-gradient-to-tr from-amber-400/20 to-yellow-500/20 blur-3xl" />
        <div className="absolute right-[6%] top-[40%] h-80 w-80 rounded-full bg-gradient-to-tr from-yellow-300/20 to-amber-500/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
        <motion.div style={{ y, opacity }} className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs text-yellow-200">
            <Sparkles size={14} /> New • Noir & Gold aesthetic
          </div>
          <h1 className="bg-gradient-to-b from-yellow-100 to-yellow-400/80 bg-clip-text text-5xl font-semibold leading-tight text-transparent sm:text-6xl">
            A magistral website experience.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-zinc-300">
            Noir moderne, doré, intriguant. Crisp typography, cinematic motion, and tactile interactions—built with React, Tailwind, and Framer Motion.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic>
              <UIButton>
                Explore the Demo <ArrowUpRight size={16} />
              </UIButton>
            </Magnetic>
            <UIButton className="bg-yellow-500/10 text-yellow-200 hover:bg-yellow-500/20">
              <Play size={16} /> Watch Teaser
            </UIButton>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: <Zap className="h-5 w-5" />, title: "60fps Motion", desc: "GPU-accelerated, scroll-synced animations that feel alive." },
            { icon: <ShieldCheck className="h-5 w-5" />, title: "Robust by Design", desc: "Accessible, responsive, and production-ready components." },
            { icon: <Star className="h-5 w-5" />, title: "Apple‑grade Polish", desc: "Glass, depth, and micro‑interactions—tastefully applied." },
          ].map((f, i) => (
            <motion.div key={i} initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6, delay: 0.05 * i }}>
              <TiltCard className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-300">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-1 text-sm text-zinc-300">{f.desc}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Showcase = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.05]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -20]);

  return (
    <section id="showcase" ref={ref} className="relative border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_20%,rgba(250,204,21,0.08),transparent)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-white">Showcase</h2>
          <a href="#" className="inline-flex items-center gap-2 text-sm text-yellow-200 hover:text-white">
            Explore components <ArrowRight size={16} />
          </a>
        </div>
        <motion.div style={{ scale, y }} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TiltCard className="p-0 overflow-hidden">
            <div className="h-64 w-full bg-gradient-to-tr from-zinc-800 via-zinc-700 to-zinc-900" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">Hero with Parallax</h3>
              <p className="mt-1 text-sm text-zinc-300">Cinematic above-the-fold storytelling with scroll-linked motion.</p>
            </div>
          </TiltCard>
          <TiltCard className="p-0 overflow-hidden">
            <div className="h-64 w-full bg-gradient-to-tr from-zinc-800 via-zinc-700 to-zinc-900" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">Depth & Glass</h3>
              <p className="mt-1 text-sm text-zinc-300">Glassmorphism, soft shadows, and tactile hover states that feel premium.</p>
            </div>
          </TiltCard>
          <TiltCard className="p-0 overflow-hidden md:col-span-2">
            <div className="h-72 w-full bg-gradient-to-tr from-zinc-800 via-zinc-700 to-zinc-900" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">Sticky Scroll Narrative</h3>
              <p className="mt-1 text-sm text-zinc-300">Pin sections, animate layers, and guide attention like a product film.</p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    { name: "Starter", price: "$19", tagline: "For personal projects", features: ["All core sections", "Email support", "MIT license"], cta: "Start Free" },
    { name: "Pro", price: "$79", tagline: "For serious creators", features: ["All Starter", "Premium effects", "Design tokens"], cta: "Go Pro", highlight: true },
    { name: "Enterprise", price: "Custom", tagline: "For teams at scale", features: ["Design review", "Priority support", "Custom sections"], cta: "Talk to us" },
  ];
  return (
    <section id="pricing" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-white">Pricing</h2>
          <p className="mt-2 text-zinc-300">Simple tiers with everything you need to ship a world‑class site.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <TiltCard key={t.name} glow className={`p-6 ${t.highlight ? "border-amber-400/30 bg-zinc-900/70" : ""}`}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-semibold text-white">{t.name}</h3>
                <span className="text-sm text-zinc-400">{t.tagline}</span>
              </div>
              <div className="mt-4 text-4xl font-semibold tracking-tight text-yellow-300">{t.price}</div>
              <ul className="mt-6 space-y-2 text-sm text-zinc-300">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check size={16} className="text-yellow-300" /> {f}
                  </li>
                ))}
              </ul>
              <Magnetic className="mt-6">
                <UIButton className={t.highlight ? "bg-gradient-to-tr from-yellow-300 to-amber-400" : ""}>{t.cta}</UIButton>
              </Magnetic>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const items = [
    { q: "Is this production‑ready?", a: "Yes. It’s responsive, accessible, and uses well‑tested patterns." },
    { q: "Can I customize the theme?", a: "Absolutely. Update Tailwind tokens to switch vibes in minutes." },
    { q: "Does it support Next.js?", a: "Yes—drop this component into a Next.js page and you’re set." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-semibold text-white">FAQ</h2>
        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/40">
          {items.map((it, i) => (
            <div key={i} className="p-6">
              <button className="flex w-full items-center justify-between text-left text-lg font-medium text-white" onClick={() => setOpen((v) => (v === i ? -1 : i))}>
                {it.q}
                <ChevronRight className={`transition-transform ${open === i ? "rotate-90" : ""}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden pt-3 text-zinc-300">{it.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="border-t border-white/10 py-10">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
      <p className="text-sm text-zinc-400">© {new Date().getFullYear()} Magistral. All rights reserved.</p>
      <div className="flex items-center gap-4 text-zinc-400">
        <a href="#" className="hover:text-yellow-200"><Github size={18} /></a>
        <a href="#" className="hover:text-yellow-200">Terms</a>
        <a href="#" className="hover:text-yellow-200">Privacy</a>
      </div>
    </div>
  </footer>
);

export default function MagistralLandingNoirGold() {
  return (
    <div className="min-h-screen scroll-smooth bg-[#070707] text-white antialiased">
      <Nav />
      <main>
        <Hero />
        <section id="features" className="relative border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-semibold text-white">Design that sparks curiosity</h2>
              <p className="mt-2 text-zinc-300">Noir moderne, doré et intrigant. Opinionated where it matters. Flexible everywhere else.</p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {["Precision grid", "Cinematic motion", "Glass depth", "Micro‑interactions", "Tactile hover", "Pixel‑perfect"].map((f) => (
                <div key={f} className="rounded-3xl border border-white/10 bg-zinc-900/50 p-5 text-sm text-yellow-200/80">
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>
        <Showcase />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

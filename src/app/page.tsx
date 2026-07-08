"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Brain, Shield, Users, MapPin, Activity, Zap, Globe, ChevronRight,
  BarChart3, Heart, Leaf, Radio, Truck, Accessibility, Star, ArrowRight,
  Play, Menu, X, Sparkles, Eye, Clock, TrendingUp, Monitor
} from "lucide-react";

const NAV_ITEMS = ["Features", "Modules", "Technology", "Impact"];

const STATS = [
  { value: "16", label: "Host Cities", icon: Globe },
  { value: "48", label: "Teams", icon: Users },
  { value: "80K+", label: "Capacity", icon: Activity },
  { value: "12", label: "AI Modules", icon: Brain },
];

const MODULES = [
  { icon: Monitor, title: "AI Command Center", desc: "Real-time stadium intelligence with live heatmaps, risk alerts, and AI recommendations.", color: "#0057FF" },
  { icon: Brain, title: "AI Fan Assistant", desc: "Multilingual GenAI chatbot for navigation, food, tickets, and emergencies.", color: "#00C2FF" },
  { icon: MapPin, title: "Smart Navigation", desc: "Indoor navigation with wheelchair routes, family paths, and emergency exits.", color: "#16C784" },
  { icon: Users, title: "Crowd Intelligence", desc: "Predictive crowd analytics with density monitoring and congestion forecasting.", color: "#F5A623" },
  { icon: Truck, title: "Transportation AI", desc: "Live traffic, parking, metro, and ride-sharing coordination.", color: "#8B5CF6" },
  { icon: Accessibility, title: "Accessibility AI", desc: "Voice assistant, sign language avatar, and wheelchair-friendly routing.", color: "#EC4899" },
  { icon: Radio, title: "Volunteer Operations", desc: "AI task allocation, shift scheduling, and real-time coordination.", color: "#14B8A6" },
  { icon: Heart, title: "Medical AI", desc: "Emergency triage, AED locations, ambulance coordination, and hospital routing.", color: "#FF4D4F" },
  { icon: Shield, title: "Security AI", desc: "Incident reporting, suspicious activity detection, and emergency broadcasts.", color: "#F97316" },
  { icon: Leaf, title: "Sustainability AI", desc: "Energy optimization, carbon tracking, and AI sustainability suggestions.", color: "#22C55E" },
  { icon: BarChart3, title: "Tournament Ops", desc: "Match timeline, venue management, VIP operations, and broadcast control.", color: "#6366F1" },
  { icon: Sparkles, title: "Executive Dashboard", desc: "AI-generated summaries, KPIs, risk analysis, and predictive insights.", color: "#0057FF" },
];

const PARTNERS = ["FIFA", "Google Cloud", "Microsoft Azure", "OpenAI", "NVIDIA", "Qualcomm", "SAP", "Cisco"];

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const num = parseInt(target.replace(/\D/g, ""));
  const nonNum = target.replace(/\d/g, "");

  useEffect(() => {
    let start = 0;
    const end = num;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [num]);

  return <span>{count}{nonNum}{suffix}</span>;
}

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 border-b border-black/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Stadium<span className="gradient-text">IQ</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors">{item}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link href="/dashboard" className="btn-primary flex items-center gap-2 text-sm !py-2.5 !px-5">
              Launch Platform <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden border-t border-black/5 bg-white overflow-hidden">
              <div className="p-4 space-y-3">
                {NAV_ITEMS.map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium">{item}</a>
                ))}
                <Link href="/dashboard" className="btn-primary block text-center mt-4 text-sm">Launch Platform</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern" />
        <div className="hero-orb w-[600px] h-[600px] bg-[#0057FF]/20 top-[-200px] right-[-200px]" />
        <div className="hero-orb w-[400px] h-[400px] bg-[#00C2FF]/15 bottom-[-100px] left-[-100px]" style={{ animationDelay: "2s" }} />
        <div className="hero-orb w-[300px] h-[300px] bg-[#16C784]/10 top-[30%] left-[20%]" style={{ animationDelay: "4s" }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
            <span className="ai-chip text-sm">
              <Sparkles className="w-3.5 h-3.5" /> Powered by Generative AI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6"
          >
            The Intelligent{" "}
            <span className="gradient-text">Operating System</span>{" "}
            for Smart Stadiums
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            StadiumIQ AI orchestrates crowd intelligence, fan experience, security operations,
            and sustainability — powering FIFA World Cup 2026 with real-time AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dashboard" className="btn-primary flex items-center gap-2 text-base !py-3.5 !px-8">
              <Play className="w-4 h-4" /> Launch Command Center
            </Link>
            <a href="#modules" className="btn-secondary flex items-center gap-2 text-base !py-3.5 !px-8">
              Explore Modules <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Live Preview Widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 mx-auto max-w-4xl"
          >
            <div className="relative rounded-2xl overflow-hidden border border-black/5 shadow-elevation-4 bg-white">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-black/5 bg-[#F8FAFC]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-[var(--text-secondary)] font-medium">stadiumiq.ai/command-center</span>
                </div>
                <span className="live-indicator text-[10px]">LIVE</span>
              </div>
              <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Occupancy", value: "84.3%", icon: Users, color: "#0057FF" },
                  { label: "Fan Score", value: "94.2", icon: Star, color: "#16C784" },
                  { label: "Response", value: "2.4m", icon: Clock, color: "#00C2FF" },
                  { label: "AI Alerts", value: "3", icon: Eye, color: "#F5A623" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                    className="text-center p-4 rounded-xl bg-[#F8FAFC]"
                  >
                    <item.icon className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
                    <div className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</div>
                    <div className="text-xs text-[var(--text-secondary)] mt-1">{item.label}</div>
                  </motion.div>
                ))}
              </div>
              {/* AI Recommendation Preview */}
              <div className="px-6 pb-6">
                <div className="rounded-xl border border-[#F5A623]/20 bg-[#F5A623]/5 p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Brain className="w-4 h-4 text-[#F5A623]" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-[#F5A623]">AI Recommendation</div>
                    <div className="text-sm text-[var(--text-secondary)] mt-1">
                      East Stand at 96% capacity. Redirecting 400 fans via Gate S2 — estimated relief in 8 minutes.
                    </div>
                  </div>
                  <span className="text-xs text-[var(--text-secondary)] whitespace-nowrap">97% conf.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 border-y border-black/5 bg-white/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3 text-[var(--primary)]" />
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text">
                  <AnimatedCounter target={stat.value} />
                </div>
                <div className="text-sm text-[var(--text-secondary)] mt-1 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="ai-chip mb-4 inline-flex"><TrendingUp className="w-3.5 h-3.5" /> Why StadiumIQ</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-4">
              Managing 80,000 fans<br />
              <span className="gradient-text">shouldn&apos;t feel like guesswork</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mt-4 max-w-2xl mx-auto">
              Traditional stadium operations rely on manual monitoring and reactive responses.
              StadiumIQ AI transforms this with predictive intelligence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Eye, title: "Predictive, Not Reactive", desc: "AI anticipates crowd surges, security risks, and operational bottlenecks before they happen." },
              { icon: Brain, title: "AI-Native Operations", desc: "Every module is powered by generative AI that explains, recommends, and adapts in real-time." },
              { icon: Globe, title: "Unified Intelligence", desc: "One platform connecting fans, security, medical, transport, and sustainability — all thinking together." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="premium-card p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0057FF]/10 to-[#00C2FF]/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-[#0057FF]" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Modules Grid */}
      <section id="modules" className="py-24 bg-[#F8FAFC] relative">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="ai-chip mb-4 inline-flex"><Sparkles className="w-3.5 h-3.5" /> 12 AI Modules</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-4">
              One platform.<br />
              <span className="gradient-text">Infinite intelligence.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {MODULES.map((mod, i) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="premium-card p-6 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ background: `${mod.color}15` }}>
                  <mod.icon className="w-5 h-5" style={{ color: mod.color }} />
                </div>
                <h3 className="text-base font-bold mb-1.5">{mod.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{mod.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Built with <span className="gradient-text">cutting-edge AI</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mt-4 max-w-2xl mx-auto">Enterprise-grade architecture designed for real-time operations at massive scale.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Generative AI", items: ["GPT-4o", "Gemini Pro", "LangChain", "RAG Pipeline"] },
              { title: "Real-Time", items: ["WebSocket", "Redis Streams", "Kafka", "Edge Computing"] },
              { title: "Computer Vision", items: ["YOLO v8", "OpenCV", "Crowd Analytics", "Anomaly Detection"] },
              { title: "Cloud Native", items: ["Kubernetes", "Docker", "Terraform", "GitHub Actions"] },
            ].map((cat, i) => (
              <motion.div key={cat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="premium-card p-6">
                <h3 className="font-bold mb-4 text-[#0057FF]">{cat.title}</h3>
                <div className="space-y-2">
                  {cat.items.map(item => (
                    <div key={item} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0057FF]" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="py-24 bg-gradient-to-br from-[#0A0F1C] to-[#141927] text-white relative overflow-hidden">
        <div className="hero-orb w-[500px] h-[500px] bg-[#0057FF]/20 top-[-200px] right-[-100px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Projected <span className="bg-gradient-to-r from-[#00C2FF] to-[#0057FF] bg-clip-text text-transparent">Impact</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "40%", label: "Faster Emergency Response" },
              { value: "60%", label: "Reduced Queue Times" },
              { value: "25%", label: "Energy Savings" },
              { value: "94%", label: "Fan Satisfaction" },
            ].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-4xl font-extrabold bg-gradient-to-r from-[#00C2FF] to-[#0057FF] bg-clip-text text-transparent mb-2">{item.value}</div>
                <div className="text-sm text-white/60">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-[var(--text-secondary)] font-medium mb-8">TRUSTED BY WORLD-CLASS ORGANIZATIONS</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {PARTNERS.map(p => (
              <span key={p} className="text-lg font-bold text-[var(--text-secondary)]/30 hover:text-[var(--text-secondary)]/60 transition-colors cursor-default">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Ready to experience the future of<br />
              <span className="gradient-text">stadium intelligence?</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-8">
              Launch the full StadiumIQ AI platform and explore all 12 modules in action.
            </p>
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2 text-base !py-4 !px-10">
              <Zap className="w-5 h-5" /> Launch StadiumIQ AI
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-black/5 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold">Stadium<span className="gradient-text">IQ</span> AI</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              © 2026 StadiumIQ AI — FIFA World Cup 2026 Smart Stadium Platform
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

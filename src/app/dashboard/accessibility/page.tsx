"use client";

import { motion } from "framer-motion";
import { Accessibility, Eye, Ear, Hand, Volume2, Languages, Brain, MessageSquare, Navigation, Smartphone, Monitor } from "lucide-react";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const features = [
  { icon: Volume2, title: "Voice Assistant", desc: "Natural language voice control in 8 languages for hands-free stadium navigation.", status: "active", color: "#0057FF" },
  { icon: Hand, title: "Sign Language Avatar", desc: "AI-powered sign language interpreter avatar for deaf and hard-of-hearing fans.", status: "active", color: "#8B5CF6" },
  { icon: Eye, title: "Screen Reader", desc: "Full screen reader compatibility with ARIA labels and semantic navigation.", status: "active", color: "#00C2FF" },
  { icon: Monitor, title: "High Contrast Mode", desc: "Enhanced visibility with adjustable contrast, font sizes, and color schemes.", status: "active", color: "#F5A623" },
  { icon: MessageSquare, title: "Speech to Text", desc: "Real-time speech transcription for announcements and conversations.", status: "active", color: "#16C784" },
  { icon: Languages, title: "Text to Speech", desc: "AI narration of all text content with natural voice synthesis.", status: "active", color: "#EC4899" },
  { icon: Navigation, title: "Wheelchair Routing", desc: "AI-optimized paths ensuring elevator access, ramp availability, and smooth surfaces.", status: "active", color: "#0057FF" },
  { icon: Ear, title: "Hearing Assistance", desc: "T-coil compatible hearing loop system with AI-enhanced audio clarity.", status: "active", color: "#F97316" },
];

const stats = [
  { label: "Accessible Routes", value: "100%", color: "#16C784" },
  { label: "Voice Sessions", value: "2,340", color: "#0057FF" },
  { label: "Sign Language Requests", value: "89", color: "#8B5CF6" },
  { label: "AI Companions Active", value: "156", color: "#00C2FF" },
];

export default function AccessibilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Accessibility AI</h1>
        <p className="text-sm text-[var(--text-secondary)]">Inclusive stadium experience powered by AI — ensuring every fan belongs</p>
      </div>

      {/* WCAG Compliance Banner */}
      <motion.div {...fadeUp} className="premium-card p-5 bg-gradient-to-r from-[#0057FF]/5 to-[#00C2FF]/5 border-l-4 border-l-[#0057FF]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#0057FF]/10 flex items-center justify-center">
            <Accessibility className="w-6 h-6 text-[#0057FF]" />
          </div>
          <div>
            <h3 className="font-bold">WCAG 2.1 AAA Compliant</h3>
            <p className="text-sm text-[var(--text-secondary)]">StadiumIQ meets the highest accessibility standards. All features designed with universal access in mind.</p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5 text-center">
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <motion.div key={f.title} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110" style={{ background: `${f.color}12` }}>
              <f.icon className="w-5 h-5" style={{ color: f.color }} />
            </div>
            <h3 className="text-sm font-bold mb-1">{f.title}</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{f.desc}</p>
            <span className="inline-flex items-center gap-1 mt-3 px-2 py-0.5 rounded-full bg-[#16C784]/10 text-[#16C784] text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16C784]" /> Active
            </span>
          </motion.div>
        ))}
      </div>

      {/* AI Companion */}
      <motion.div {...fadeUp} transition={{ delay: 0.3 }} className="premium-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-[#0057FF]" />
          <h3 className="font-bold">AI Companion</h3>
          <span className="ai-chip !text-[10px]">Personalized</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          The AI Companion provides a personalized accessibility experience for each fan. It learns preferences, adapts communication style, 
          and proactively offers assistance based on individual needs. Currently serving 156 fans with personalized support including 
          wheelchair route optimization, audio descriptions of match events, and real-time sign language interpretation.
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          {["Voice Navigation", "Audio Descriptions", "Haptic Feedback"].map(feature => (
            <div key={feature} className="p-3 rounded-xl border border-[#0057FF]/15 bg-[#0057FF]/5 text-center">
              <span className="text-sm font-semibold text-[#0057FF]">{feature}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

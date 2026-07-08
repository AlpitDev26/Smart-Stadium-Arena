"use client";

import { motion } from "framer-motion";
import { Heart, MapPin, Phone, Clock, AlertTriangle, Ambulance, Brain, Activity, CheckCircle2, Users } from "lucide-react";
import { medicalData } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };
const sevColor = (s: string) => s === "high" ? "#FF4D4F" : s === "moderate" ? "#F5A623" : "#16C784";

export default function MedicalAI() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Medical AI</h1>
          <span className="live-indicator">LIVE</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">AI-powered emergency triage, medical coordination & hospital routing</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: AlertTriangle, label: "Active Requests", value: medicalData.activeRequests, color: "#FF4D4F" },
          { icon: CheckCircle2, label: "Resolved Today", value: medicalData.resolvedToday, color: "#16C784" },
          { icon: Clock, label: "Avg Response", value: medicalData.avgResponseTime, color: "#0057FF" },
          { icon: Users, label: "Staff On Duty", value: medicalData.staffOnDuty, color: "#00C2FF" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${s.color}12` }}>
              <s.icon className="w-5 h-5" style={{ color: s.color }} />
            </div>
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* AI Triage Summary */}
      <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="premium-card p-5 border-l-4 border-l-[#FF4D4F]">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-[#FF4D4F]" />
          <h3 className="font-bold">AI Triage Summary</h3>
          <span className="ai-chip !text-[10px]">Auto-generated</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          3 active medical requests. Heat-related incidents elevated due to 28°C temperature and high crowd density in East Stand. 
          AI recommends deploying additional hydration stations in East and North zones. All AED units operational. 
          Ambulance Unit A3 on standby at Gate E for potential critical transport.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Cases */}
        <div className="lg:col-span-2">
          <h3 className="font-bold mb-4">Active Cases</h3>
          <div className="space-y-3">
            {medicalData.recentCases.map((c, i) => (
              <motion.div key={c.id} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${sevColor(c.severity)}12` }}>
                      <Heart className="w-5 h-5" style={{ color: sevColor(c.severity) }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{c.type}</div>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mt-1">
                        <MapPin className="w-3 h-3" /> {c.location}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{ background: `${sevColor(c.severity)}12`, color: sevColor(c.severity) }}>{c.status}</span>
                    <div className="text-[10px] text-[var(--text-secondary)] mt-1">{c.time}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hospital & AED */}
        <div className="space-y-4">
          <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
            <h3 className="font-bold mb-3">Nearest Hospitals</h3>
            <div className="space-y-3">
              {medicalData.hospitals.map(h => (
                <div key={h.name} className="p-3 rounded-xl border border-[var(--border)]">
                  <div className="text-sm font-semibold">{h.name}</div>
                  <div className="flex items-center gap-4 mt-1.5 text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{h.distance}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{h.eta}</span>
                    <span className="flex items-center gap-1"><Activity className="w-3 h-3" />{h.beds} beds</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="premium-card p-5">
            <h3 className="font-bold mb-2">Resources</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">AED Locations</span><span className="font-bold text-[#0057FF]">{medicalData.aedLocations}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Ambulances Ready</span><span className="font-bold text-[#16C784]">{medicalData.ambulancesReady}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">First Aid Kits</span><span className="font-bold">64</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Defibrillators</span><span className="font-bold">{medicalData.aedLocations}</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

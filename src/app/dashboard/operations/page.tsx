"use client";

import { motion } from "framer-motion";
import { BarChart3, Clock, CheckCircle2, AlertCircle, Radio, Camera, Package, Truck, Brain, ChevronRight, Play, Calendar } from "lucide-react";
import { operationsData } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

export default function Operations() {
  const { matchTimeline, equipment, broadcasts } = operationsData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Tournament Operations</h1>
        <p className="text-sm text-[var(--text-secondary)]">Match timeline, venue management, broadcasts & logistics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Calendar, label: "Match Day", value: "Day 18", color: "#0057FF" },
          { icon: Camera, label: "Broadcasts", value: `${broadcasts.active}/${broadcasts.cameras}`, color: "#8B5CF6" },
          { icon: Package, label: "Equipment", value: `${equipment.operational}%`, color: "#16C784" },
          { icon: Radio, label: "Networks", value: broadcasts.networks, color: "#00C2FF" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <s.icon className="w-5 h-5 mb-3" style={{ color: s.color }} />
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Match Timeline */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card p-5">
          <h3 className="font-bold mb-4">Match Day Timeline</h3>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-[var(--border)]" />
            <div className="space-y-4">
              {matchTimeline.map((item, i) => {
                const isActive = item.status === "active";
                const isCompleted = item.status === "completed";
                return (
                  <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.03 }} className="flex items-start gap-4 relative">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 ${
                      isActive ? "bg-[#0057FF] border-[#0057FF] text-white" : isCompleted ? "bg-white border-[#16C784]" : "bg-white border-[var(--border)]"
                    }`}>
                      {isActive ? <Play className="w-4 h-4" /> : isCompleted ? <CheckCircle2 className="w-4 h-4 text-[#16C784]" /> : <Clock className="w-4 h-4 text-[var(--text-secondary)]" />}
                    </div>
                    <div className={`flex-1 p-3 rounded-xl ${isActive ? "bg-[#0057FF]/5 border border-[#0057FF]/20" : "border border-transparent"}`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-semibold ${isActive ? "text-[#0057FF]" : isCompleted ? "" : "text-[var(--text-secondary)]"}`}>{item.event}</span>
                        <span className="text-xs text-[var(--text-secondary)] font-mono">{item.time}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Equipment & Broadcast */}
        <div className="space-y-4">
          <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
            <h3 className="font-bold mb-3">Equipment Status</h3>
            <div className="space-y-3">
              {[
                { label: "Operational", value: equipment.operational, color: "#16C784" },
                { label: "Maintenance", value: equipment.maintenance, color: "#F5A623" },
                { label: "Offline", value: equipment.offline, color: "#FF4D4F" },
              ].map(e => (
                <div key={e.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: e.color }} />
                    <span className="text-sm">{e.label}</span>
                  </div>
                  <span className="text-sm font-bold">{e.value}%</span>
                </div>
              ))}
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-[var(--border)] mt-2">
                <div className="h-full bg-[#16C784]" style={{ width: `${equipment.operational}%` }} />
                <div className="h-full bg-[#F5A623]" style={{ width: `${equipment.maintenance}%` }} />
                <div className="h-full bg-[#FF4D4F]" style={{ width: `${equipment.offline}%` }} />
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="premium-card p-5">
            <h3 className="font-bold mb-3">Broadcast Operations</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Total Cameras</span><span className="font-bold">{broadcasts.cameras}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Active Feeds</span><span className="font-bold text-[#16C784]">{broadcasts.active}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Networks</span><span className="font-bold">{broadcasts.networks}</span></div>
              <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Stream Quality</span><span className="font-bold text-[#0057FF]">4K HDR</span></div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.25 }} className="premium-card p-5 border-l-4 border-l-[#0057FF]">
            <div className="flex items-center gap-2 mb-2"><Brain className="w-4 h-4 text-[#0057FF]" /><h4 className="font-bold text-sm">AI Insight</h4></div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">Post-match cleanup estimated at 2.5 hours. Pre-positioning cleaning crews at high-traffic zones recommended for Argentina vs France at 20:00.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

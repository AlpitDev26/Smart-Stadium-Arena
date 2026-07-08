"use client";

import { motion } from "framer-motion";
import { Shield, AlertTriangle, Eye, Camera, Radio, Users, Brain, MapPin, ChevronRight, CheckCircle2 } from "lucide-react";
import { securityIncidents } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const severityColor = (s: string) => s === "high" ? "#FF4D4F" : s === "medium" ? "#F5A623" : "#16C784";
const statusColor = (s: string) => s === "active" ? "#FF4D4F" : s === "resolved" ? "#16C784" : "#F5A623";

const aiSummary = `Security operations are running at elevated monitoring level. 3 active incidents require attention. East Stand has increased security presence due to high crowd density. All restricted zones are secure. Facial recognition systems operational across all 28 gates. No high-threat alerts.`;

const cameras = [
  { id: "CAM-N1", zone: "North Gate", status: "active", alerts: 0 },
  { id: "CAM-N2", zone: "North Concourse", status: "active", alerts: 1 },
  { id: "CAM-E1", zone: "East Stand", status: "active", alerts: 2 },
  { id: "CAM-S1", zone: "South Gate", status: "active", alerts: 0 },
  { id: "CAM-W1", zone: "West VIP", status: "active", alerts: 0 },
  { id: "CAM-P1", zone: "Parking A", status: "maintenance", alerts: 0 },
];

export default function SecurityAI() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Security AI</h1>
          <span className="live-indicator">LIVE</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">AI-enhanced security monitoring, incident management & threat detection</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: AlertTriangle, label: "Active Incidents", value: "3", color: "#FF4D4F" },
          { icon: CheckCircle2, label: "Resolved Today", value: "47", color: "#16C784" },
          { icon: Camera, label: "Active Cameras", value: "28/32", color: "#0057FF" },
          { icon: Shield, label: "Threat Level", value: "Low", color: "#16C784" },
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

      {/* AI Situation Summary */}
      <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="premium-card p-5 border-l-4 border-l-[#0057FF]">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-[#0057FF]" />
          <h3 className="font-bold">AI Situation Summary</h3>
          <span className="ai-chip !text-[10px]">Auto-generated</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{aiSummary}</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Incidents */}
        <div className="lg:col-span-2">
          <h3 className="font-bold mb-4">Incident Feed</h3>
          <div className="space-y-3">
            {securityIncidents.map((inc, i) => (
              <motion.div key={inc.id} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${severityColor(inc.severity)}12` }}>
                      <AlertTriangle className="w-5 h-5" style={{ color: severityColor(inc.severity) }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold capitalize">{inc.type.replace(/_/g, " ")}</div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-secondary)]">
                        <MapPin className="w-3 h-3" /> {inc.location}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mt-1.5">{inc.description}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: `${statusColor(inc.status)}12`, color: statusColor(inc.status) }}>{inc.status}</span>
                    <div className="text-[10px] text-[var(--text-secondary)] mt-1">{inc.time}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Camera Feed */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Camera className="w-5 h-5 text-[#0057FF]" />
            <h3 className="font-bold">Camera Status</h3>
          </div>
          <div className="space-y-2.5">
            {cameras.map(cam => (
              <div key={cam.id} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--bg)] transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${cam.status === "active" ? "bg-[#16C784]" : "bg-[#F5A623]"}`} />
                  <div>
                    <div className="text-sm font-medium">{cam.id}</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">{cam.zone}</div>
                  </div>
                </div>
                {cam.alerts > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FF4D4F]/10 text-[#FF4D4F]">{cam.alerts} alert{cam.alerts > 1 ? "s" : ""}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

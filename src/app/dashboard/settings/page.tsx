"use client";

import { motion } from "framer-motion";
import { Settings, Moon, Sun, Bell, Globe, Shield, User, Palette, Monitor, Smartphone, Zap } from "lucide-react";
import { useState } from "react";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button 
      role="switch" 
      aria-checked={checked} 
      aria-label={label}
      onClick={onChange} 
      className={`w-11 h-6 rounded-full transition-colors relative ${checked ? "bg-[#0057FF]" : "bg-[var(--border)]"}`}
    >
      <div className={`w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5 transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [aiInsights, setAiInsights] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Settings</h1>
        <p className="text-sm text-[var(--text-secondary)]">Configure your StadiumIQ AI platform preferences</p>
      </div>

      {/* Profile */}
      <motion.div {...fadeUp} className="premium-card p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><User className="w-4 h-4" /> Profile</h3>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center text-white text-xl font-bold">SO</div>
          <div>
            <div className="font-bold text-lg">Stadium Operator</div>
            <div className="text-sm text-[var(--text-secondary)]">admin@stadiumiq.ai</div>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0057FF]/10 text-[#0057FF]">Enterprise Admin</span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Full Name</label>
            <input id="fullName" defaultValue="Stadium Operator" className="w-full bg-[var(--bg)] rounded-xl px-4 py-2.5 text-sm border border-[var(--border)] outline-none focus:border-[#0057FF]/30" />
          </div>
          <div>
            <label htmlFor="email" className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Email</label>
            <input id="email" defaultValue="admin@stadiumiq.ai" className="w-full bg-[var(--bg)] rounded-xl px-4 py-2.5 text-sm border border-[var(--border)] outline-none focus:border-[#0057FF]/30" />
          </div>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div {...fadeUp} transition={{ delay: 0.05 }} className="premium-card p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Palette className="w-4 h-4" /> Preferences</h3>
        <div className="space-y-4">
          {[
            { label: "Push Notifications", desc: "Receive real-time alerts for incidents", checked: notifications, onChange: () => setNotifications(!notifications) },
            { label: "AI Insights", desc: "Show AI recommendations on dashboard", checked: aiInsights, onChange: () => setAiInsights(!aiInsights) },
            { label: "Auto-Refresh", desc: "Refresh data every 5 seconds", checked: autoRefresh, onChange: () => setAutoRefresh(!autoRefresh) },
            { label: "Sound Alerts", desc: "Play sounds for critical incidents", checked: soundAlerts, onChange: () => setSoundAlerts(!soundAlerts) },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div>
                <div className="text-sm font-medium">{item.label}</div>
                <div className="text-xs text-[var(--text-secondary)]">{item.desc}</div>
              </div>
              <Toggle checked={item.checked} onChange={item.onChange} label={item.label} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Platform Info */}
      <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="premium-card p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Zap className="w-4 h-4" /> Platform</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Version</span><span className="font-medium">2.0.26 (FIFA WC 2026)</span></div>
          <div className="flex justify-between"><span className="text-[var(--text-secondary)]">AI Engine</span><span className="font-medium">GPT-4o + Gemini Pro</span></div>
          <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Data Refresh</span><span className="font-medium">Real-time (5s)</span></div>
          <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Uptime</span><span className="font-medium text-[#16C784]">99.99%</span></div>
        </div>
      </motion.div>
    </div>
  );
}

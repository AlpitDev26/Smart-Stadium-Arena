"use client";

import { motion } from "framer-motion";
import { Radio, Users, Clock, CheckCircle2, Star, Calendar, Brain, MessageSquare, MapPin } from "lucide-react";
import { volunteerData } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const tasks = [
  { id: 1, title: "Guide fans to Section E2", assignee: "Sarah Chen", priority: "high", status: "in_progress", location: "East Gate" },
  { id: 2, title: "Restock water station N3", assignee: "Marco Rivera", priority: "medium", status: "pending", location: "North Concourse" },
  { id: 3, title: "Assist wheelchair access at Gate S1", assignee: "Aisha Patel", priority: "high", status: "in_progress", location: "South Gate" },
  { id: 4, title: "Lost & Found desk coverage", assignee: "James Kim", priority: "low", status: "completed", location: "Info Desk" },
  { id: 5, title: "Emergency exit signage check", assignee: "Unassigned", priority: "medium", status: "pending", location: "All Zones" },
];

export default function VolunteerOps() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Volunteer Operations</h1>
        <p className="text-sm text-[var(--text-secondary)]">AI-powered task allocation, shift management & volunteer coordination</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Active Now", value: volunteerData.activeNow, total: volunteerData.totalVolunteers, color: "#0057FF" },
          { icon: CheckCircle2, label: "Tasks Done", value: volunteerData.tasksCompleted, color: "#16C784" },
          { icon: Clock, label: "Pending", value: volunteerData.tasksPending, color: "#F5A623" },
          { icon: Star, label: "Avg Rating", value: volunteerData.avgRating, color: "#00C2FF" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <s.icon className="w-5 h-5 mb-3" style={{ color: s.color }} />
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Task Board */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-bold">AI Task Board</h3>
            <span className="ai-chip !text-[10px]"><Brain className="w-3 h-3" /> Auto-assigned</span>
          </div>
          <div className="space-y-3">
            {tasks.map((t, i) => (
              <motion.div key={t.id} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-semibold">{t.title}</div>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-[var(--text-secondary)]">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{t.assignee}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{t.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${t.priority === "high" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : t.priority === "medium" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#16C784]/10 text-[#16C784]"}`}>{t.priority}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${t.status === "completed" ? "bg-[#16C784]/10 text-[#16C784]" : t.status === "in_progress" ? "bg-[#0057FF]/10 text-[#0057FF]" : "bg-[var(--border)] text-[var(--text-secondary)]"}`}>{t.status.replace(/_/g, " ")}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Shifts */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="premium-card p-5">
            <div className="flex items-center gap-2 mb-3"><Calendar className="w-4 h-4 text-[#0057FF]" /><h3 className="font-bold text-sm">Shifts</h3></div>
            <div className="space-y-2.5">
              {volunteerData.shifts.map(s => (
                <div key={s.name} className="flex items-center justify-between p-2.5 rounded-lg border border-[var(--border)]">
                  <div>
                    <div className="text-sm font-medium">{s.name}</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">{s.time}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status === "active" ? "bg-[#0057FF]/10 text-[#0057FF]" : s.status === "completed" ? "bg-[#16C784]/10 text-[#16C784]" : "bg-[var(--border)] text-[var(--text-secondary)]"}`}>{s.status}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Volunteers */}
          <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
            <h3 className="font-bold text-sm mb-3">Top Volunteers</h3>
            <div className="space-y-2.5">
              {volunteerData.topVolunteers.map((v, i) => (
                <div key={v.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--bg)] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center text-white text-[10px] font-bold">{v.avatar}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{v.name}</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">{v.role} • {v.tasks} tasks</div>
                  </div>
                  <div className="flex items-center gap-0.5 text-xs font-semibold text-[#F5A623]"><Star className="w-3 h-3" />{v.rating}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

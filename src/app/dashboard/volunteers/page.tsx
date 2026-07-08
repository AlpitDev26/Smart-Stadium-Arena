"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Radio, Users, Clock, CheckCircle2, Star, Calendar, Brain, MessageSquare, MapPin, Plus, X } from "lucide-react";
import { volunteerData } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const INITIAL_TASKS = [
  { id: 1, title: "Guide fans to Section E2", assignee: "Sarah Chen", priority: "high", status: "in_progress", location: "East Gate" },
  { id: 2, title: "Restock water station N3", assignee: "Marco Rivera", priority: "medium", status: "pending", location: "North Concourse" },
  { id: 3, title: "Assist wheelchair access at Gate S1", assignee: "Aisha Patel", priority: "high", status: "in_progress", location: "South Gate" },
  { id: 4, title: "Lost & Found desk coverage", assignee: "James Kim", priority: "low", status: "completed", location: "Info Desk" },
  { id: 5, title: "Emergency exit signage check", assignee: "Unassigned", priority: "medium", status: "pending", location: "All Zones" },
];

export default function VolunteerOps() {
  const [taskList, setTaskList] = useState(INITIAL_TASKS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskLocation, setNewTaskLocation] = useState("Gate Cluster");
  const [newTaskPriority, setNewTaskPriority] = useState("medium");
  const [newTaskAssignee, setNewTaskAssignee] = useState("Unassigned");

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const task = {
      id: Date.now(),
      title: newTaskTitle,
      assignee: newTaskAssignee,
      priority: newTaskPriority,
      status: "pending",
      location: newTaskLocation,
    };

    setTaskList([task, ...taskList]);
    setNewTaskTitle("");
    setNewTaskLocation("Gate Cluster");
    setNewTaskPriority("medium");
    setNewTaskAssignee("Unassigned");
    setIsFormOpen(false);
  };

  const handleToggleStatus = (id: number) => {
    setTaskList(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === "pending" ? "in_progress" : t.status === "in_progress" ? "completed" : "pending";
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight mb-1">Volunteer Operations</h1>
          <p className="text-sm text-[var(--text-secondary)]">AI-powered task allocation, shift management & volunteer coordination</p>
        </div>
        <button 
          onClick={() => setIsFormOpen(!isFormOpen)} 
          aria-label="Add new volunteer task"
          className="flex items-center gap-1.5 px-4 py-2 bg-[#0057FF] hover:bg-[#0046CC] text-white text-xs font-semibold rounded-xl shadow-lg shadow-[#0057FF]/15 transition-all"
        >
          {isFormOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {isFormOpen ? "Cancel" : "Dispatch Task"}
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Active Now", value: volunteerData.activeNow, total: volunteerData.totalVolunteers, color: "#0057FF" },
          { icon: CheckCircle2, label: "Tasks Done", value: volunteerData.tasksCompleted, color: "#16C784" },
          { icon: Clock, label: "Pending", value: volunteerData.tasksPending, color: "#F5A623" },
          { icon: Star, label: "Avg Rating", value: volunteerData.avgRating, color: "#00C2FF" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <s.icon className="w-5 h-5 mb-3" style={{ color: s.color }} aria-hidden="true" />
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {isFormOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-5 border border-[#0057FF]/20 bg-[#0057FF]/5">
          <h3 className="font-bold text-sm mb-3">Create Dispatch Task</h3>
          <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="taskTitle" className="text-xs font-medium text-[var(--text-secondary)] block mb-1">Task Title</label>
              <input 
                id="taskTitle" 
                type="text" 
                value={newTaskTitle} 
                onChange={e => setNewTaskTitle(e.target.value)} 
                placeholder="e.g. Assist gate crowd flow" 
                className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#0057FF]/40" 
              />
            </div>
            <div>
              <label htmlFor="taskLocation" className="text-xs font-medium text-[var(--text-secondary)] block mb-1">Location</label>
              <input 
                id="taskLocation" 
                type="text" 
                value={newTaskLocation} 
                onChange={e => setNewTaskLocation(e.target.value)} 
                className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#0057FF]/40" 
              />
            </div>
            <div>
              <label htmlFor="taskPriority" className="text-xs font-medium text-[var(--text-secondary)] block mb-1">Priority</label>
              <select 
                id="taskPriority" 
                value={newTaskPriority} 
                onChange={e => setNewTaskPriority(e.target.value)} 
                className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#0057FF]/40"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                type="submit" 
                className="w-full bg-[#0057FF] text-white text-xs font-bold py-2 rounded-xl transition-all hover:bg-[#0046CC]"
              >
                Confirm Dispatch
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Task Board */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-bold">AI Task Board</h3>
            <span className="ai-chip !text-[10px]"><Brain className="w-3 h-3" /> Auto-assigned</span>
          </div>
          <div className="space-y-3">
            {taskList.map((t, i) => (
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
                    <button 
                      onClick={() => handleToggleStatus(t.id)}
                      title="Toggle task status"
                      aria-label="Toggle task status"
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer border border-transparent hover:border-[#0057FF]/30 transition-all ${t.status === "completed" ? "bg-[#16C784]/10 text-[#16C784]" : t.status === "in_progress" ? "bg-[#0057FF]/10 text-[#0057FF]" : "bg-[var(--border)] text-[var(--text-secondary)]"}`}
                    >
                      {t.status.replace(/_/g, " ")}
                    </button>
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

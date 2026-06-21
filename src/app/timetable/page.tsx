"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData } from "@/data/mockData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Edit, Save, BellRing, Sparkles, Check } from "lucide-react";

// Mappings for color coding subjects in the schedule
const slotColorMap: Record<string, { bg: string; text: string; border: string }> = {
  math: { bg: "bg-blue-50 dark:bg-blue-950/20", text: "text-blue-600 dark:text-blue-400", border: "border-blue-200 dark:border-blue-900/40" },
  science: { bg: "bg-green-50 dark:bg-green-950/20", text: "text-green-600 dark:text-green-400", border: "border-green-200 dark:border-green-900/40" },
  english: { bg: "bg-purple-50 dark:bg-purple-950/20", text: "text-purple-600 dark:text-purple-400", border: "border-purple-200 dark:border-purple-900/40" },
  history: { bg: "bg-red-50 dark:bg-red-950/20", text: "text-red-600 dark:text-red-400", border: "border-red-200 dark:border-red-900/40" },
  geography: { bg: "bg-teal-50 dark:bg-teal-950/20", text: "text-teal-600 dark:text-teal-400", border: "border-teal-200 dark:border-teal-900/40" },
  civics: { bg: "bg-amber-50 dark:bg-amber-950/20", text: "text-amber-600 dark:text-amber-400", border: "border-amber-200 dark:border-amber-900/40" },
  marathi: { bg: "bg-orange-50 dark:bg-orange-950/20", text: "text-orange-600 dark:text-orange-400", border: "border-orange-200 dark:border-orange-900/40" },
  hindi: { bg: "bg-pink-50 dark:bg-pink-950/20", text: "text-pink-600 dark:text-pink-400", border: "border-pink-200 dark:border-pink-900/40" },
  revision: { bg: "bg-indigo-50 dark:bg-indigo-950/20", text: "text-indigo-600 dark:text-indigo-450", border: "border-indigo-200 dark:border-indigo-900/40" },
  quiz: { bg: "bg-violet-50 dark:bg-violet-950/20", text: "text-violet-600 dark:text-violet-400", border: "border-violet-200 dark:border-violet-900/40" },
  free: { bg: "bg-slate-50 dark:bg-slate-900/40", text: "text-slate-500", border: "border-slate-200 dark:border-slate-800" },
};

const getSubjectName = (id: string) => {
  if (id === "revision") return "Exam Revision 🔄";
  if (id === "quiz") return "Weekly Mock Quiz 🏆";
  if (id === "free") return "Free Time 🎮";
  const found = subjectsData.find((s) => s.id === id);
  return found ? found.name : id;
};

export default function Timetable() {
  const { timetable, updateTimetableSlot } = useApp();
  const [editingSlot, setEditingSlot] = useState<{ day: string; slot: "morning" | "afternoon" | "evening" } | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const handleSlotChange = (day: string, slot: "morning" | "afternoon" | "evening", subjectId: string) => {
    updateTimetableSlot(day, slot, subjectId);
    setEditingSlot(null);
    triggerToast(`Timetable Updated: ${day} ${slot} slot changed to ${getSubjectName(subjectId)}.`);
  };

  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const slots: ("morning" | "afternoon" | "evening")[] = ["morning", "afternoon", "evening"];
  const slotLabels = {
    morning: { label: "Morning", time: "08:00 AM - 12:00 PM" },
    afternoon: { label: "Afternoon", time: "01:00 PM - 05:00 PM" },
    evening: { label: "Evening", time: "06:00 PM - 09:00 PM" },
  };

  // Selectable options
  const optionList = [
    { id: "math", name: "Mathematics" },
    { id: "science", name: "Science & Tech" },
    { id: "english", name: "English" },
    { id: "marathi", name: "Marathi" },
    { id: "hindi", name: "Hindi" },
    { id: "history", name: "History" },
    { id: "geography", name: "Geography" },
    { id: "civics", name: "Civics" },
    { id: "revision", name: "Exam Revision" },
    { id: "quiz", name: "Weekly Mock Quiz" },
    { id: "free", name: "Free Time" },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Weekly Study Timetable <Sparkles className="w-5 h-5 text-brand-yellow animate-pulse" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Organize your slots, color-code your planner, and click any cell to edit your schedule.</p>
      </div>

      {/* Main Grid Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-x-auto">
        <table className="w-full border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-left">
              <th className="py-3 px-4 text-xs font-black text-slate-400 uppercase tracking-widest w-40">Day</th>
              {slots.map((s) => (
                <th key={s} className="py-3 px-4 w-60">
                  <span className="text-xs font-black text-slate-900 dark:text-white">{slotLabels[s].label}</span>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">{slotLabels[s].time}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => {
              // Highlight current day of the week
              const todayIndex = new Date().getDay(); // 0 is Sunday, 1 is Monday...
              const dayIndex = days.indexOf(day);
              // Normalize Sunday (0 in JS, index 6 in our array)
              const isToday = (todayIndex === 0 && dayIndex === 6) || (todayIndex === dayIndex + 1);

              return (
                <tr
                  key={day}
                  className={`border-b border-slate-100 dark:border-slate-800/40 transition-all ${
                    isToday ? "bg-brand-blue/5 dark:bg-brand-blue/10 font-bold" : ""
                  }`}
                >
                  <td className="py-4 px-4 flex items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{day}</span>
                    {isToday && (
                      <span className="text-[9px] font-black text-white px-1.5 py-0.5 bg-brand-blue rounded-md animate-pulse">
                        Today
                      </span>
                    )}
                  </td>

                  {slots.map((slot) => {
                    const slotSubjectId = timetable[day]?.[slot] || "free";
                    const colors = slotColorMap[slotSubjectId] || slotColorMap.free;
                    const isEditing = editingSlot?.day === day && editingSlot?.slot === slot;

                    return (
                      <td key={slot} className="py-2.5 px-3 relative">
                        {isEditing ? (
                          /* EDITING SELECTION CONTAINER */
                          <div className="z-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1.5 shadow-lg flex items-center gap-2">
                            <select
                              value={slotSubjectId}
                              onChange={(e) => handleSlotChange(day, slot, e.target.value)}
                              className="w-full text-xs font-bold bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue"
                            >
                              {optionList.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          /* ACTIVE CARD RENDERER */
                          <div
                            onClick={() => setEditingSlot({ day, slot })}
                            className={`group cursor-pointer p-3 rounded-xl border border-dashed hover:border-solid hover:scale-101 active:scale-98 transition-all flex flex-col justify-between min-h-[70px] ${colors.bg} ${colors.border}`}
                          >
                            <span className={`text-xs font-black ${colors.text}`}>
                              {getSubjectName(slotSubjectId)}
                            </span>
                            <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-slate-400 flex items-center gap-1 self-end transition-opacity">
                              <Edit className="w-3.5 h-3.5" /> Edit
                            </span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Reminder Widget */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="font-extrabold text-sm text-slate-455 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <BellRing className="w-5 h-5 text-brand-orange animate-swing" /> Timetable Alerts Setup
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Smart Study Alerts", desc: "Push notification mock alerts 15 minutes before study slots begin.", active: true },
            { title: "Weekly Progress Review", desc: "Get an email report of chapters covered, score metrics, and timesheets.", active: false },
          ].map((rem, i) => (
            <div
              key={i}
              className="p-4 border border-slate-250 dark:border-slate-800/80 bg-slate-50/20 dark:bg-slate-950/20 rounded-2xl flex items-start justify-between"
            >
              <div className="space-y-1 pr-6">
                <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200">{rem.title}</h4>
                <p className="text-[10px] text-slate-450 dark:text-slate-400 font-semibold leading-relaxed">{rem.desc}</p>
              </div>
              <button
                onClick={() => triggerToast(`Alert Setting changed: '${rem.title}' configured.`)}
                className={`p-1.5 rounded-lg border text-xs font-black flex items-center gap-1 transition-all ${
                  rem.active
                    ? "bg-brand-blue border-brand-blue text-white"
                    : "border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {rem.active ? <Check className="w-3.5 h-3.5" /> : "Enable"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Alert Popups (Toast Notification) */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 left-6 bg-slate-900 border border-slate-800 dark:bg-white dark:border-slate-200 text-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl z-50 text-xs font-bold flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-brand-yellow animate-spin" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

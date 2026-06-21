"use client";

import { useApp } from "@/context/AppContext";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  Plus,
  AlertCircle,
  Sparkles,
  Calendar as CalendarIcon,
  Trash2,
} from "lucide-react";

export default function DailyPlanner() {
  const {
    dailyTasks,
    toggleTask,
    addTask,
    addXp,
    triggerConfetti,
    unlockBadge,
  } = useApp();

  // Pomodoro States
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes default
  const [isRunning, setIsRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<"work" | "break">("work");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // New task input state
  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskXp, setNewTaskXp] = useState(30);

  // Calendar states
  const [selectedDay, setSelectedDay] = useState(20); // Today is 20th of June
  const currentMonth = "June 2026";
  const daysInMonth = 30;

  // Manage Pomodoro Timer Interval
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsRunning(false);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, timerMode]);

  const handleTimerComplete = () => {
    if (timerMode === "work") {
      addXp(40); // 40 XP for working
      unlockBadge("pomodoro_master");
      triggerConfetti();
      alert("Great job focusing! You earned 40 XP. Take a short 5-minute break.");
      // Toggle to break mode
      setTimerMode("break");
      setTimeLeft(5 * 60);
    } else {
      alert("Break is over! Time to focus.");
      setTimerMode("work");
      setTimeLeft(25 * 60);
    }
  };

  const toggleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = (mins: number = 25) => {
    setIsRunning(false);
    setTimeLeft(mins * 60);
  };

  const setWorkMode = () => {
    setTimerMode("work");
    resetTimer(25);
  };

  const setBreakMode = () => {
    setTimerMode("break");
    resetTimer(5);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Add a task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addTask(newTaskText, newTaskXp);
    setNewTaskText("");
    setNewTaskXp(30);
  };

  const progressPercent = (timeLeft / (timerMode === "work" ? 25 * 60 : 5 * 60)) * 100;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Daily Study Planner & Pomodoro <Sparkles className="w-5 h-5 text-brand-yellow animate-bounce" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Structure your studies, focus with the Pomodoro timer, and earn daily rewards.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Pomodoro Timer (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between items-center text-center space-y-6">
          <div className="w-full flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-extrabold text-sm text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-blue" /> Study Timer
            </h3>
            <span className="text-[10px] font-black text-brand-blue px-2 py-0.5 bg-brand-blue/10 rounded-full">
              {timerMode === "work" ? "Focusing" : "Break time"}
            </span>
          </div>

          {/* Graphical timer ring placeholder */}
          <div className="relative w-48 h-48 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center border-4 border-slate-100 dark:border-slate-800">
            {/* Absolute overlay progress indicator (using custom background styling) */}
            <div
              className="absolute inset-0 rounded-full opacity-10 transition-all duration-300"
              style={{
                background: `conic-gradient(var(--brand-blue) ${progressPercent}%, transparent ${progressPercent}% 100%)`,
              }}
            />
            <div className="space-y-1 z-10">
              <p className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                {formatTime(timeLeft)}
              </p>
              <p className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase">
                {timerMode === "work" ? "Work Session" : "Short Break"}
              </p>
            </div>
          </div>

          {/* Mode Switchers */}
          <div className="flex gap-2">
            <button
              onClick={setWorkMode}
              className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                timerMode === "work"
                  ? "bg-brand-blue text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
              }`}
            >
              Study Focus (25m)
            </button>
            <button
              onClick={setBreakMode}
              className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                timerMode === "break"
                  ? "bg-brand-blue text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
              }`}
            >
              Short Break (5m)
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 w-full">
            <button
              onClick={toggleStartPause}
              className="flex-1 py-3 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-2xl font-extrabold text-xs shadow-md shadow-brand-blue/10 active:scale-97 transition-all flex items-center justify-center gap-1.5"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4.5 h-4.5" /> Pause Timer
                </>
              ) : (
                <>
                  <Play className="w-4.5 h-4.5 fill-current" /> Start Focus
                </>
              )}
            </button>
            <button
              onClick={() => resetTimer(timerMode === "work" ? 25 : 5)}
              className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350 rounded-2xl active:scale-97 transition-all flex items-center justify-center"
            >
              <RotateCcw className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="text-[10px] text-slate-450 dark:text-slate-500 font-bold bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100 dark:border-slate-850/40 w-full flex items-center gap-2 text-left">
            <AlertCircle className="w-4.5 h-4.5 text-brand-orange flex-shrink-0" />
            Completing a study focus block rewards +40 XP and marks streak progression!
          </div>
        </div>

        {/* Right Side: Tasks & Mini Calendar (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mini Calendar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-brand-purple" /> Study Schedule Calendar
              </h3>
              <span className="text-xs font-black text-slate-800 dark:text-slate-200">{currentMonth}</span>
            </div>

            {/* Grid of days */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {/* Day abbreviations */}
              {["M", "T", "W", "T", "F", "S", "S"].map((dayName, idx) => (
                <span key={idx} className="text-[10px] font-black text-slate-400 py-1">
                  {dayName}
                </span>
              ))}

              {/* Pad first few days (June 2026 starts on Monday, so no padding needed!) */}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const isSelected = selectedDay === dayNum;
                // Highlight active streak days (say days 16, 17, 18, 19, 20)
                const isStreakDay = dayNum >= 16 && dayNum <= 20;

                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDay(dayNum)}
                    className={`h-9 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center relative ${
                      isSelected
                        ? "bg-brand-blue text-white font-black scale-105 shadow-sm"
                        : isStreakDay
                        ? "bg-orange-50 dark:bg-orange-950/20 text-orange-600 border border-orange-200/30"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350"
                    }`}
                  >
                    <span>{dayNum}</span>
                    {isStreakDay && !isSelected && (
                      <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tasks Manager Checklist */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              🎯 Custom Checklist
            </h3>

            {/* Task Add Form */}
            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                placeholder="Add custom task (e.g. Solve 3 Science PYQs)..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-150 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <select
                value={newTaskXp}
                onChange={(e) => setNewTaskXp(parseInt(e.target.value, 10))}
                className="px-3 border border-slate-200 dark:border-slate-800 rounded-xl text-xs bg-slate-50 dark:bg-slate-950 font-bold text-slate-700 dark:text-slate-300"
              >
                <option value={20}>+20 XP</option>
                <option value={30}>+30 XP</option>
                <option value={50}>+50 XP</option>
              </select>
              <button
                type="submit"
                className="p-2.5 bg-brand-blue text-white rounded-xl hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* List of Tasks */}
            <div className="space-y-2">
              {dailyTasks.map((t) => (
                <div
                  key={t.id}
                  className={`flex items-center justify-between p-3.5 border rounded-2xl transition-all ${
                    t.completed
                      ? "bg-slate-50 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/10 opacity-60"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <button
                    onClick={() => toggleTask(t.id)}
                    className="flex items-center gap-2.5 text-left flex-1"
                  >
                    <div
                      className={`w-4.5 h-4.5 rounded flex items-center justify-center border ${
                        t.completed
                          ? "bg-brand-green border-brand-green text-white"
                          : "border-slate-300 dark:border-slate-750 bg-slate-50 dark:bg-slate-950"
                      }`}
                    >
                      {t.completed && <CheckCircle className="w-3.5 h-3.5 fill-current" />}
                    </div>
                    <span className={`text-xs font-bold ${t.completed ? "line-through text-slate-400" : "text-slate-800 dark:text-slate-250"}`}>
                      {t.text}
                    </span>
                  </button>
                  <span className="text-[10px] font-black text-brand-blue px-2 py-0.5 bg-brand-blue/5 rounded-md">
                    +{t.xpReward} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

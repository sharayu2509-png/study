"use client";

import { useApp } from "@/context/AppContext";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Search,
  Mic,
  MicOff,
  Flame,
  Sun,
  Moon,
  Menu,
  Bell,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const { xp, level, streak, darkMode, toggleDarkMode } = useApp();
  const [searchVal, setSearchVal] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Calculate XP progress bar values
  const xpNeeded = level * 300;
  const progressPercent = Math.min((xp / xpNeeded) * 100, 100);

  // Format path for breadcrumb display
  const getBreadcrumbs = () => {
    if (pathname === "/") return "Home";
    const parts = pathname.split("/").filter((x) => x);
    return parts
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).replace("-", " "))
      .join(" / ");
  };

  // Mock Voice Search
  const handleVoiceSearch = () => {
    if (isListening) return;
    setIsListening(true);
    // Simulate speech recognition
    setTimeout(() => {
      setSearchVal("Linear Equations Formulas");
      setIsListening(false);
    }, 2000);
  };

  return (
    <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-20 px-4 py-3 flex items-center justify-between gap-4">
      {/* Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5 text-slate-700 dark:text-slate-300" />
        </button>

        <div className="hidden sm:block">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Shree Classes
          </span>
          <h1 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            {getBreadcrumbs()}
          </h1>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md relative hidden md:block">
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search notes, chapters, formulas..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full pl-10 pr-10 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-brand-blue dark:focus:ring-brand-purple text-slate-800 dark:text-slate-100"
          />
          <button
            onClick={handleVoiceSearch}
            className="absolute right-3 p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors group"
          >
            {isListening ? (
              <span className="flex h-4 w-4 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <Mic className="relative inline-flex rounded-full w-4 h-4 text-red-500" />
              </span>
            ) : (
              <Mic className="w-4 h-4 text-slate-400 group-hover:text-brand-blue" />
            )}
          </button>
        </div>

        {/* Listening Speech Bubble */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-0 right-0 top-full mt-2 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/40 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 animate-spin" />
              Listening... Try saying: &quot;Linear Equations Formulas&quot;
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-3">
        {/* Streak Counter */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/40 cursor-default"
        >
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-pulse" />
          <span className="text-sm font-extrabold text-orange-600 dark:text-orange-400">
            {streak}
          </span>
        </motion.div>

        {/* XP Level Bar */}
        <div className="hidden sm:flex flex-col items-end gap-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold text-slate-400">LVL {level}</span>
            <span className="text-xs font-black text-brand-blue">{xp}/{xpNeeded} XP</span>
          </div>
          <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-brand-blue to-brand-green"
            />
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all active:scale-95"
        >
          {darkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all active:scale-95 relative"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          </button>

          {/* Notifications Modal Popup */}
          <AnimatePresence>
            {notificationsOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setNotificationsOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl z-50 p-4"
                >
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                    <span>Notifications</span>
                    <span className="text-[10px] text-brand-blue font-bold px-2 py-0.5 bg-brand-blue/10 rounded-full">New</span>
                  </h3>
                  <div className="space-y-2">
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">🏆 Streak Secured!</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Awesome! You study streaks are on fire. Keep it up!</p>
                    </div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">📅 History Timetable Slot</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">You have History scheduled in the next hour.</p>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

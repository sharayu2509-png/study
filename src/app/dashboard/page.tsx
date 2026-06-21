"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData, motivationalQuotes } from "@/data/mockData";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  CheckSquare,
  BookOpen,
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Compass,
  Trophy,
} from "lucide-react";

export default function Dashboard() {
  const {
    user,
    xp,
    level,
    streak,
    dailyTasks,
    toggleTask,
    completedChapters,
    quizScores,
  } = useApp();

  const [quote, setQuote] = useState("");

  // Select a quote on client side only to avoid server-client text mismatch
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setQuote(motivationalQuotes[randomIndex]);
  }, []);

  // Calculate XP progress bar values
  const xpNeeded = level * 300;
  const progressPercent = Math.min((xp / xpNeeded) * 100, 100);

  // Performance calculations
  const totalChaptersCompleted = completedChapters.length;
  const accuracy = quizScores.length
    ? Math.round(
        (quizScores.reduce((sum, q) => sum + q.score, 0) /
          quizScores.reduce((sum, q) => sum + q.total, 0)) *
          100
      )
    : 0;

  // Render container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Greeting Banner */}
      <motion.div
        variants={itemVariants}
        className="p-6 rounded-3xl bg-gradient-to-tr from-brand-blue to-brand-purple text-white relative overflow-hidden shadow-xl"
      >
        <div className="relative z-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black">
            Namaste, {user?.name || "Student"}! 🎓
          </h2>
          <p className="text-sm font-bold text-white/80 max-w-xl">
            {quote || "Learn Smart, Score Better. Let's make today count!"}
          </p>
        </div>
        <div className="absolute right-6 bottom-[-20px] text-8xl opacity-10 pointer-events-none select-none">
          📖
        </div>
      </motion.div>

      {/* Grid: Streaks & XP Progress + Daily Goals */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Streak & XP Widget (5 cols) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
        >
          <div>
            <h3 className="font-extrabold text-base text-slate-400 uppercase tracking-wider mb-4">
              Your Standing
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/20 flex items-center justify-center border border-orange-200/35">
                <Flame className="w-8 h-8 text-orange-500 fill-orange-500 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-400">STUDY STREAK</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">
                  {streak} Days Active
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/40">
            <div className="flex justify-between items-center">
              <span className="text-sm font-black text-slate-800 dark:text-slate-200">
                Level {level}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {xp}/{xpNeeded} XP
              </span>
            </div>
            <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-blue to-brand-green transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-brand-yellow" /> Earn {xpNeeded - xp} more XP to reach Level {level + 1}!
            </p>
          </div>
        </motion.div>

        {/* Daily Goals Checklist Widget (7 cols) */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-base text-slate-400 uppercase tracking-wider">
              Daily study goals
            </h3>
            <span className="text-[10px] font-bold text-brand-green px-2 py-0.5 bg-brand-green/10 rounded-full">
              Gain XP!
            </span>
          </div>

          <div className="space-y-3">
            {dailyTasks.length === 0 ? (
              <p className="text-sm text-slate-400 py-4 text-center">No tasks for today. Add some in the Daily Planner!</p>
            ) : (
              dailyTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all group ${
                    task.completed
                      ? "bg-slate-50 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/20 opacity-60 line-through"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-blue/50 dark:hover:border-brand-purple/50 shadow-sm active:scale-99"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      task.completed
                        ? "bg-brand-green border-brand-green text-white"
                        : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 group-hover:border-brand-blue"
                    }`}
                  >
                    {task.completed && <CheckSquare className="w-4.5 h-4.5" />}
                  </div>
                  <span
                    className={`text-sm font-bold flex-1 ${
                      task.completed ? "text-slate-400" : "text-slate-700 dark:text-slate-350"
                    }`}
                  >
                    {task.text}
                  </span>
                  <span className="text-xs font-black text-brand-blue px-2 py-0.5 bg-brand-blue/5 dark:bg-brand-blue/10 rounded-md">
                    +{task.xpReward} XP
                  </span>
                </button>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Analytics KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Completed Chapters", value: totalChaptersCompleted, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/20" },
          { title: "Quiz Accuracy", value: `${accuracy}%`, icon: TrendingUp, color: "text-brand-green", bg: "bg-green-50 dark:bg-green-950/20" },
          { title: "Study Hours", value: "14 hrs", icon: Clock, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950/20" },
          { title: "Unlocked Badges", value: user?.role === "student" ? "2 / 6" : "All", icon: Trophy, color: "text-brand-yellow", bg: "bg-yellow-50 dark:bg-yellow-950/20" },
        ].map((card, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 hover:scale-103 transition-transform"
          >
            <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center`}>
              <card.icon className={`w-5.5 h-5.5 ${card.color}`} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase tracking-wide">
                {card.title}
              </p>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                {card.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recently Viewed Subjects & Upcoming Tests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recently viewed card */}
        <motion.div
          variants={itemVariants}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <h3 className="font-extrabold text-base text-slate-400 uppercase tracking-wider mb-4">
            Recent Syllabus Topics
          </h3>
          <div className="space-y-3">
            {subjectsData.slice(0, 2).map((sub) => {
              const cap = sub.chapters[0];
              return (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-green flex items-center justify-center text-xl font-bold">
                      💡
                    </div>
                    <div>
                      <p className="text-xs font-black text-brand-blue">{sub.name}</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                        {cap.name}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/subjects"
                    className="p-2.5 bg-white dark:bg-slate-900 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-350 rounded-xl hover:scale-105 transition-transform"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Upcoming Mock Exams Scheduler */}
        <motion.div
          variants={itemVariants}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <h3 className="font-extrabold text-base text-slate-400 uppercase tracking-wider mb-4">
            Upcoming Mock Tests
          </h3>
          <div className="space-y-3">
            {[
              { id: 1, exam: "Algebra Term Exam Mock Paper", date: "June 22, 2026", duration: "2 Hours", type: "Math", style: "border-blue-200/50 bg-blue-50/40 dark:bg-blue-950/10 text-blue-600" },
              { id: 2, exam: "Science Gravitation Practice Quiz", date: "June 24, 2026", duration: "30 Mins", type: "Science", style: "border-green-200/50 bg-green-50/40 dark:bg-green-950/10 text-green-600" },
            ].map((t) => (
              <div
                key={t.id}
                className={`flex items-center justify-between p-3.5 border rounded-2xl ${t.style}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-slate-900 rounded-lg">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {t.exam}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {t.date} • {t.duration}
                    </p>
                  </div>
                </div>
                <Link
                  href="/quizzes"
                  className="px-3.5 py-1.5 bg-brand-blue hover:bg-brand-blue/90 font-bold text-xs text-white rounded-xl active:scale-95 transition-transform"
                >
                  Start
                </Link>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

"use client";

import { useApp } from "@/context/AppContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Flame,
  Award,
  Heart,
  TrendingUp,
  Clock,
  Sparkles,
  CheckCircle,
} from "lucide-react";

export default function ParentDashboard() {
  const {
    xp,
    level,
    streak,
    addXp,
    triggerConfetti,
    quizScores,
  } = useApp();

  const [boostSent, setBoostSent] = useState(false);

  const handleSendBoost = () => {
    addXp(100);
    setBoostSent(true);
    triggerConfetti();
    setTimeout(() => setBoostSent(false), 3000);
  };

  // Performance calculations
  const avgAccuracy = quizScores.length
    ? Math.round(
        (quizScores.reduce((sum, q) => sum + q.score, 0) /
          quizScores.reduce((sum, q) => sum + q.total, 0)) *
          100
      )
    : 82;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Parent Dashboard <Users className="w-5 h-5 text-rose-500" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Track your child&apos;s educational streak progress, test scores, and send learning boosts.</p>
      </div>

      {/* Child Summary Profile Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Child Meta */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950/20 text-2xl flex items-center justify-center border border-blue-205/45">
            🎓
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Aryan Sharma</h3>
            <p className="text-xs text-slate-400 font-bold mt-0.5">Grade 10 (SSC State Board)</p>
          </div>
        </div>

        {/* Child Level Stats */}
        <div className="space-y-2 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850/40">
          <div className="flex justify-between items-center text-xs font-black">
            <span className="text-slate-850 dark:text-slate-200">Level {level} Student</span>
            <span className="text-slate-400">Streak: {streak} Days</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-brand-blue to-brand-green"
              style={{ width: `${(xp / (level * 300)) * 100}%` }}
            />
          </div>
        </div>

        {/* Send Boost Action */}
        <div className="flex justify-center md:justify-end">
          <button
            onClick={handleSendBoost}
            disabled={boostSent}
            className="px-5 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 disabled:bg-rose-400 text-white font-extrabold text-xs shadow-lg shadow-rose-500/20 hover:scale-103 transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Heart className={`w-4 h-4 ${boostSent ? "fill-current" : ""}`} />
            {boostSent ? "Support Boost Sent! (+100 XP)" : "Send Study Boost (+100 XP)"}
          </button>
        </div>
      </div>

      {/* Renders KPIs & Chapters Trackers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weekly Stats Report */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            📈 Academic Score Overview
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850">
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-5 h-5 text-brand-green" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Average MCQ Accuracy</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Calculated over all quiz attempts</p>
                </div>
              </div>
              <span className="text-sm font-black text-brand-green px-3 py-1 bg-brand-green/10 rounded-full">
                {avgAccuracy}%
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-brand-blue" />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Time Studied Today</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Logged via focus Pomodoros</p>
                </div>
              </div>
              <span className="text-sm font-black text-brand-blue px-3 py-1 bg-brand-blue/10 rounded-full">
                90 Mins
              </span>
            </div>
          </div>
        </div>

        {/* Syllabus Progress Tracking */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            🏆 Completed Milestones
          </h3>
          <div className="space-y-3">
            {[
              { subject: "Mathematics", chapter: "Linear Equations", score: "8/10", date: "June 18, 2026" },
              { subject: "Science & Tech", chapter: "Gravitation", score: "9/10", date: "June 19, 2026" },
            ].map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/10 rounded-2xl"
              >
                <div className="space-y-0.5">
                  <span className="text-[9px] font-black text-brand-blue">{m.subject}</span>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{m.chapter}</h4>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200">Score: {m.score}</p>
                  <p className="text-[9px] text-slate-400 font-semibold mt-0.5">{m.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

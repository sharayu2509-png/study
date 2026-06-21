"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData } from "@/data/mockData";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import {
  TrendingUp,
  Brain,
  Award,
  Clock,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

export default function ProgressTracker() {
  const { completedChapters, quizScores } = useApp();
  const [mounted, setMounted] = useState(false);

  // Prevent Recharts SSR hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  // Performance calculations
  const totalChaptersCompleted = completedChapters.length;
  const avgAccuracy = quizScores.length
    ? Math.round(
        (quizScores.reduce((sum, q) => sum + q.score, 0) /
          quizScores.reduce((sum, q) => sum + q.total, 0)) *
          100
      )
    : 80; // default mock fallback

  // 1. Data for subject performance chart
  const subjectChartData = subjectsData.map((sub) => {
    const scores = quizScores.filter((q) => q.subjectId === sub.id);
    const avgScore = scores.length
      ? Math.round(
          (scores.reduce((sum, q) => sum + q.score, 0) /
            scores.reduce((sum, q) => sum + q.total, 0)) *
            100
        )
      : 70 + Math.floor(Math.random() * 20); // mock realistic default if empty
    return {
      name: sub.name.substring(0, 10),
      Accuracy: avgScore,
    };
  });

  // 2. Data for weekly study timeline chart
  const timeChartData = [
    { day: "Mon", Minutes: 45 },
    { day: "Tue", Minutes: 60 },
    { day: "Wed", Minutes: 30 },
    { day: "Thu", Minutes: 90 },
    { day: "Fri", Minutes: 45 },
    { day: "Sat", Minutes: 120 },
    { day: "Sun", Minutes: 60 },
  ];

  // Strengths and weaknesses calculations
  const strengths = subjectsData
    .map((sub) => {
      const scores = quizScores.filter((q) => q.subjectId === sub.id);
      const avg = scores.length
        ? Math.round(
            (scores.reduce((sum, q) => sum + q.score, 0) /
              scores.reduce((sum, q) => sum + q.total, 0)) *
              100
          )
        : 75;
      return { name: sub.name, score: avg };
    })
    .filter((s) => s.score >= 80)
    .slice(0, 3);

  const weaknesses = subjectsData
    .map((sub) => {
      const scores = quizScores.filter((q) => q.subjectId === sub.id);
      const avg = scores.length
        ? Math.round(
            (scores.reduce((sum, q) => sum + q.score, 0) /
              scores.reduce((sum, q) => sum + q.total, 0)) *
              100
          )
        : 65;
      return { name: sub.name, score: avg };
    })
    .filter((s) => s.score < 80)
    .slice(0, 3);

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
      {/* Top Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Average Score Accuracy", value: `${avgAccuracy}%`, icon: TrendingUp, color: "text-brand-green", bg: "bg-green-50 dark:bg-green-950/20" },
          { title: "Chapters Complete", value: `${totalChaptersCompleted} Chapters`, icon: BookOpen, color: "text-brand-blue", bg: "bg-blue-50 dark:bg-blue-950/20" },
          { title: "Syllabus Covered", value: "35%", icon: Brain, color: "text-brand-purple", bg: "bg-purple-50 dark:bg-purple-950/20" },
          { title: "Total Study Time", value: "14 hrs", icon: Clock, color: "text-brand-orange", bg: "bg-orange-50 dark:bg-orange-950/20" },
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

      {/* Recharts Performance Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject accuracy bar chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
        >
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            🎯 Average Quiz Accuracy by Subject
          </h3>

          <div className="h-64 w-full text-xs font-semibold">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectChartData}>
                  <XAxis dataKey="name" stroke="#888888" tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      borderColor: "var(--border)",
                      borderRadius: "12px",
                      color: "var(--foreground)",
                    }}
                  />
                  <Bar dataKey="Accuracy" fill="var(--primary)" radius={[6, 6, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-slate-400">Loading chart...</div>
            )}
          </div>
        </motion.div>

        {/* Weekly Focus Time logged area chart */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
        >
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            📈 Study Focus Duration (Last 7 Days)
          </h3>

          <div className="h-64 w-full text-xs font-semibold">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeChartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="day" stroke="#888888" tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      borderColor: "var(--border)",
                      borderRadius: "12px",
                      color: "var(--foreground)",
                    }}
                  />
                  <Line type="monotone" dataKey="Minutes" stroke="var(--brand-purple)" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-slate-400">Loading chart...</div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Grid: Strengths & Weaknesses (col-span-2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strong Subject areas */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
        >
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 text-brand-green">
            🌟 Strong Subject Areas (&ge;80% Score)
          </h3>
          <div className="space-y-3">
            {strengths.length === 0 ? (
              <p className="text-xs text-slate-400 py-4">Keep taking quizzes to reveal your strong chapters!</p>
            ) : (
              strengths.map((str, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-green-50/20 dark:bg-green-950/10 border border-green-200/25 rounded-2xl"
                >
                  <span className="text-xs font-black text-slate-800 dark:text-slate-200">{str.name}</span>
                  <span className="text-xs font-black text-brand-green px-2 py-0.5 bg-brand-green/10 rounded-md">
                    {str.score}% Accuracy
                  </span>
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* Weak Subject Areas / Revision recommendations */}
        <motion.div
          variants={itemVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
        >
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 text-brand-orange">
            ⚠️ Subjects Needing Study Focus
          </h3>
          <div className="space-y-3">
            {weaknesses.map((weak, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 bg-orange-50/20 dark:bg-orange-950/10 border border-orange-200/25 rounded-2xl"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-black text-slate-850 dark:text-slate-200">{weak.name}</p>
                  <p className="text-[9px] text-slate-400 font-semibold">Average Accuracy: {weak.score}%</p>
                </div>
                <Link
                  href="/subjects"
                  className="px-3.5 py-1.5 bg-brand-orange text-white font-extrabold text-[10px] rounded-xl hover:scale-103 active:scale-95 transition-transform flex items-center gap-1"
                >
                  Revise Now <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

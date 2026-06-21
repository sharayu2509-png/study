"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  FileText,
  Calendar,
  Flame,
  Award,
  ArrowRight,
  Brain,
  CheckCircle,
} from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  const floatingVariants = {
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Home Navbar */}
      <nav className="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-green flex items-center justify-center text-white font-extrabold text-xl shadow-md">
            S
          </div>
          <div>
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
              Shree Classes
            </span>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">SSC Academy</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-full bg-brand-blue text-white font-bold text-sm hover:scale-105 shadow-md shadow-brand-blue/20 transition-all active:scale-95 btn-playful-green"
            style={{ backgroundColor: "var(--brand-green)", borderBottomColor: "var(--brand-green-dark)" }}
          >
            Start Learning
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6 text-center lg:text-left"
        >
          {/* Welcome Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/60 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800/40 text-brand-blue font-bold text-xs"
          >
            <Sparkles className="w-3.5 h-3.5" /> Welcome to Shree Classes
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white"
          >
            Learn Smart, <br />
            <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-green bg-clip-text text-transparent">
              Score Better!
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-semibold max-w-xl mx-auto lg:mx-0"
          >
            Make SSC board preparation fun and interactive. Play subject quizzes, generate board-grade mock question papers, build streaks, and level up your marks.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-brand-blue text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/35 hover:scale-105 active:scale-95 transition-all"
            >
              Start Learning <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/paper-generator"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold text-base flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:scale-105 active:scale-95 transition-all shadow-sm"
            >
              <FileText className="w-5 h-5 text-brand-orange" /> Paper Generator
            </Link>
            <Link
              href="/timetable"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold text-base flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:scale-105 active:scale-95 transition-all shadow-sm"
            >
              <Calendar className="w-5 h-5 text-teal-500" /> View Timetable
            </Link>
          </motion.div>

          {/* Core Highlights */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800/50"
          >
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-xs sm:text-sm">
              <CheckCircle className="w-4 h-4 text-brand-green" /> 8 SSC Subjects
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-xs sm:text-sm">
              <CheckCircle className="w-4 h-4 text-brand-green" /> AI Paper Generator
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold text-xs sm:text-sm col-span-2 md:col-span-1 justify-center md:justify-start">
              <CheckCircle className="w-4 h-4 text-brand-green" /> Live Streaks & Rewards
            </div>
          </motion.div>
        </motion.div>

        {/* Right Illustration Column */}
        <div className="lg:col-span-5 flex items-center justify-center relative min-h-[350px]">
          {/* Main central card */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="w-80 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl relative z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">⚡</span>
              <div className="flex items-center gap-1 bg-orange-100 dark:bg-orange-950/20 px-3 py-1 rounded-full text-orange-500 font-black text-xs border border-orange-200/40">
                <Flame className="w-3.5 h-3.5 fill-current" /> STREAK: 5 DAYS
              </div>
            </div>
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-3xl mb-4 font-bold text-brand-blue border border-blue-200 dark:border-blue-800/40">
              ✍️
            </div>
            <h3 className="font-extrabold text-xl mb-1 text-slate-900 dark:text-white">Active Board Prep</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mb-4">Let&apos;s build that scorecard!</p>

            <div className="space-y-2">
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-brand-blue" />
              </div>
              <div className="flex justify-between text-[10px] font-extrabold text-slate-400">
                <span>LVL 2</span>
                <span>450 / 600 XP</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Accessory Badge 1 (Math) */}
          <motion.div
            animate={{
              y: [-5, 10, -5],
              x: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-[-20px] top-10 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl flex items-center gap-2.5 z-20 hover:scale-105 transition-all cursor-default"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-black">Algebra</p>
              <p className="text-[9px] font-bold text-slate-400">Notes & Formulae</p>
            </div>
          </motion.div>

          {/* Floating Accessory Badge 2 (Quiz Badge) */}
          <motion.div
            animate={{
              y: [5, -15, 5],
              x: [0, -5, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[-20px] bottom-10 p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl flex items-center gap-3 z-20 hover:scale-105 transition-all cursor-default"
          >
            <div className="w-9 h-9 rounded-full bg-yellow-400 text-white flex items-center justify-center">
              <Award className="w-5 h-5 text-yellow-800 fill-current" />
            </div>
            <div>
              <p className="text-xs font-black">Math Wizard</p>
              <p className="text-[9px] font-bold text-brand-green">UNLOCKED! +300 XP</p>
            </div>
          </motion.div>

          {/* Decorative backdrop shapes */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-blue/10 dark:bg-brand-purple/10 rounded-full blur-3xl -z-10" />
        </div>
      </main>

      {/* Footer Info */}
      <footer className="bg-slate-100/50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 py-6 text-center text-xs font-bold text-slate-400 dark:text-slate-500">
        © 2026 Shree Classes Academy. All rights reserved. Designed for Maharashtra Board SSC Grade 10 success.
      </footer>
    </div>
  );
}

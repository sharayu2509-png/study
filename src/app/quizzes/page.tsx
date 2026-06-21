"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData, leaderboardData, badgesList, MCQ } from "@/data/mockData";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Flame,
  Award,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Check,
  X as CloseIcon,
  HelpCircle,
} from "lucide-react";

export default function Quizzes() {
  const {
    xp,
    level,
    unlockedBadges,
    addQuizScore,
    triggerConfetti,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"quizzes" | "leaderboard" | "badges">("quizzes");
  
  // Quiz running states
  const [runningQuiz, setRunningQuiz] = useState<{
    title: string;
    subjectId: string;
    questions: MCQ[];
  } | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Time elapsed counter for mock quizzes
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  // Start Timer when quiz starts
  useEffect(() => {
    if (runningQuiz && !quizFinished) {
      const interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [runningQuiz, quizFinished]);

  const startQuiz = (title: string, subjectId: string, questions: MCQ[]) => {
    setRunningQuiz({ title, subjectId, questions });
    setCurrentIdx(0);
    setSelectedOpt(null);
    setQuizAnswers([]);
    setQuizFinished(false);
    setFinalScore(0);
    setTimeElapsed(0);
  };

  const handleNext = () => {
    if (selectedOpt === null || !runningQuiz) return;
    
    const newAnswers = [...quizAnswers, selectedOpt];
    setQuizAnswers(newAnswers);
    setSelectedOpt(null);

    if (currentIdx + 1 < runningQuiz.questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      // Calculate final score
      let score = 0;
      runningQuiz.questions.forEach((q, idx) => {
        if (newAnswers[idx] === q.answerIndex) score++;
      });
      setFinalScore(score);
      setQuizFinished(true);
      addQuizScore(runningQuiz.subjectId, score, runningQuiz.questions.length);
      if (score === runningQuiz.questions.length) {
        triggerConfetti();
      }
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}m ${remaining}s`;
  };

  // Mock Exam items
  const mockExams = [
    { title: "Algebra full syllabus Mock Exam", subjectId: "math", length: 10, time: "30 Mins" },
    { title: "Science Universal Gravitation Mock Exam", subjectId: "science", length: 8, time: "25 Mins" },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Tests & Quizzes <Trophy className="w-5 h-5 text-brand-yellow animate-bounce" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Challenge yourself with quick topic assessments, full mock exams, and top the leaderboard.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Exam / Quiz area (col-span-8) */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {runningQuiz ? (
              /* ACTIVE QUIZ SIMULATOR VIEW */
              <motion.div
                key="running-quiz"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white dark:bg-slate-900 border-2 border-brand-blue/30 dark:border-brand-purple/35 rounded-3xl p-6 shadow-xl flex flex-col justify-between min-h-[400px]"
              >
                {!quizFinished ? (
                  /* STEP BY STEP QUESTION LOADER */
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{runningQuiz.title}</h4>
                        <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                          Question {currentIdx + 1} of {runningQuiz.questions.length}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-950/20 px-3 py-1 rounded-full text-brand-blue font-black text-xs border border-blue-200/40">
                        <Clock className="w-3.5 h-3.5 animate-spin" /> {formatTimer(timeElapsed)}
                      </div>
                    </div>

                    <div className="space-y-4 my-4">
                      {/* Progress Line */}
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-blue transition-all"
                          style={{ width: `${((currentIdx + 1) / runningQuiz.questions.length) * 100}%` }}
                        />
                      </div>
                      <h3 className="font-black text-base text-slate-800 dark:text-slate-200">
                        {runningQuiz.questions[currentIdx].question}
                      </h3>
                      <div className="grid grid-cols-1 gap-2.5">
                        {runningQuiz.questions[currentIdx].options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => setSelectedOpt(oIdx)}
                            className={`w-full text-left p-4 border rounded-2xl text-xs font-bold transition-all flex items-center justify-between ${
                              selectedOpt === oIdx
                                ? "bg-brand-blue/5 dark:bg-brand-blue/10 border-brand-blue text-slate-900 dark:text-white ring-1 ring-brand-blue"
                                : "bg-slate-50/50 dark:bg-slate-950/20 border-slate-200 dark:border-slate-800 hover:border-slate-350 hover:bg-slate-50"
                            }`}
                          >
                            <span>{opt}</span>
                            {selectedOpt === oIdx && <Check className="w-4 h-4 text-brand-blue" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => setRunningQuiz(null)}
                        className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        Quit Test
                      </button>
                      <button
                        onClick={handleNext}
                        disabled={selectedOpt === null}
                        className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow-md transition-all hover:scale-103 active:scale-95"
                      >
                        {currentIdx + 1 === runningQuiz.questions.length ? "Finish Exam" : "Next Question"}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* FINAL TEST REPORT CARD */
                  <div className="space-y-6 text-center py-4 flex flex-col justify-between flex-1">
                    <div className="space-y-2">
                      <div className="w-16 h-16 rounded-full bg-yellow-100 dark:bg-yellow-950/20 text-3xl flex items-center justify-center mx-auto border border-yellow-200/40">
                        🏆
                      </div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">Exam Completed!</h3>
                      <p className="text-xs text-slate-400 font-semibold">Instant score analysis for board prep</p>
                    </div>

                    {/* Stats details */}
                    <div className="grid grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850/60 max-w-md mx-auto w-full">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase">Correct</p>
                        <p className="text-lg font-black text-brand-green mt-0.5">{finalScore} / {runningQuiz.questions.length}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase">Accuracy</p>
                        <p className="text-lg font-black text-brand-blue mt-0.5">
                          {Math.round((finalScore / runningQuiz.questions.length) * 100)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase">Time</p>
                        <p className="text-lg font-black text-purple-500 mt-0.5">{formatTimer(timeElapsed)}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-550 dark:text-slate-400 max-w-sm mx-auto">
                        Excellent job! Studying this subject gained you +{finalScore * 20} XP. Head to your progress tracker to view updated weak area logs.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-center gap-4">
                      <button
                        onClick={() => startQuiz(runningQuiz.title, runningQuiz.subjectId, runningQuiz.questions)}
                        className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-extrabold text-xs rounded-xl hover:bg-slate-50 active:scale-95 transition-transform"
                      >
                        Retry Exam
                      </button>
                      <button
                        onClick={() => setRunningQuiz(null)}
                        className="px-5 py-2.5 bg-brand-blue text-white font-extrabold text-xs rounded-xl hover:scale-103 active:scale-95 transition-all shadow-md"
                      >
                        Return to List
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              /* LIST OF TESTS AVAILABLE VIEW */
              <motion.div
                key="quiz-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Topic-wise Grid list */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    📝 Chapter Wise Quick Quizzes
                  </h3>
                  <div className="space-y-3">
                    {subjectsData.map((sub) => {
                      const chap = sub.chapters[0];
                      if (!chap) return null;
                      return (
                        <div
                          key={sub.id}
                          className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 hover:border-brand-blue/30 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">💡</span>
                            <div>
                              <p className="text-xs font-black text-brand-blue">{sub.name}</p>
                              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{chap.name}</p>
                              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                                {chap.mcqs.length} MCQs • Instant Results • Earn XP
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => startQuiz(`${sub.name} - ${chap.name}`, sub.id, chap.mcqs)}
                            className="px-4 py-2 bg-brand-blue hover:bg-brand-blue/90 text-white font-extrabold text-xs rounded-xl hover:scale-103 active:scale-95 transition-transform"
                          >
                            Start Quiz
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mock Exams List */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    ⏳ Board Mock Examinations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {mockExams.map((exam, i) => {
                      // Grab MCQs from subject to simulate mock exam
                      const sub = subjectsData.find((s) => s.id === exam.subjectId) || subjectsData[0];
                      const questions = sub.chapters.flatMap((c) => c.mcqs);
                      
                      return (
                        <div
                          key={i}
                          className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/20 dark:bg-slate-950/20 hover:border-brand-purple/40 hover:shadow-sm transition-all flex flex-col justify-between h-44"
                        >
                          <div>
                            <h4 className="font-black text-sm text-slate-800 dark:text-slate-200 leading-snug">
                              {exam.title}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-semibold mt-1">
                              Duration: {exam.time} • Total: {exam.length} Questions
                            </p>
                          </div>

                          <button
                            onClick={() => startQuiz(exam.title, exam.subjectId, questions.slice(0, exam.length))}
                            className="w-full py-2.5 bg-brand-purple text-white font-extrabold text-xs rounded-xl hover:scale-103 active:scale-95 transition-all shadow-md shadow-brand-purple/10"
                          >
                            Start Exam Simulator
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Leaderboard & Badges Portals (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Navigation tabs inside right sidebar */}
          <div className="flex bg-slate-150 dark:bg-slate-850 p-1 rounded-2xl gap-1">
            {["Leaderboard", "Badges"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase() as any)}
                className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${
                  activeTab === tab.toLowerCase()
                    ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-750"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "leaderboard" ? (
              /* LEADERBOARD LIST CONTAINER */
              <motion.div
                key="leaderboard"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
              >
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-brand-yellow" /> School Ranks
                  </h3>
                  <span className="text-[9px] font-black text-slate-400 uppercase">Grade 10</span>
                </div>

                <div className="space-y-2">
                  {leaderboardData.map((u) => {
                    const isUser = u.name === "Aryan Sharma"; // Mock context user name
                    return (
                      <div
                        key={u.rank}
                        className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                          isUser
                            ? "bg-brand-blue/5 border-brand-blue dark:border-brand-purple/50"
                            : "bg-slate-50/20 dark:bg-slate-950/20 border-slate-150 dark:border-slate-850"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-black text-slate-400 w-4">{u.rank}</span>
                          <span className="text-xl">{u.avatar}</span>
                          <div>
                            <p className="text-xs font-black text-slate-850 dark:text-slate-200">
                              {u.name} {isUser && "🎓 (You)"}
                            </p>
                            <p className="text-[9px] text-slate-400 font-semibold mt-0.5">
                              Lvl {u.level} • {u.streak}d Streak
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-brand-blue bg-brand-blue/5 px-2 py-0.5 rounded-md">
                          {u.xp} XP
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              /* BADGES CABINET CONTAINER */
              <motion.div
                key="badges"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
              >
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-extrabold text-xs text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-brand-orange" /> Unlocked Badges
                  </h3>
                </div>

                <div className="space-y-3.5 max-h-[450px] overflow-y-auto pr-1">
                  {badgesList.map((badge) => {
                    const isUnlocked = unlockedBadges.includes(badge.id);
                    return (
                      <div
                        key={badge.id}
                        className={`flex items-start gap-3 p-3 rounded-2xl border transition-all ${
                          isUnlocked
                            ? "bg-slate-50/50 dark:bg-slate-950/20 border-slate-200 dark:border-slate-800"
                            : "bg-slate-50/10 dark:bg-slate-950/5 border-slate-100 dark:border-slate-900/60 opacity-40 select-none"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${badge.color} text-white flex items-center justify-center flex-shrink-0 text-xl font-bold shadow-md shadow-slate-300 dark:shadow-none`}>
                          🏆
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 truncate">
                              {badge.name}
                            </h4>
                            {isUnlocked && (
                              <span className="text-[8px] font-black text-brand-green px-1.5 py-0.5 bg-brand-green/10 rounded-md">
                                Unlocked
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 font-semibold leading-snug mt-0.5">
                            {badge.description}
                          </p>
                          <p className="text-[9px] text-brand-blue font-bold mt-1">+{badge.xpReward} XP Reward</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

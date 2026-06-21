"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData, MCQ, Chapter, Subject } from "@/data/mockData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Atom,
  BookOpen,
  Languages,
  MessageCircle,
  History as HistoryIcon,
  Globe,
  ShieldAlert,
  ChevronLeft,
  Bookmark,
  Play,
  FileText,
  HelpCircle,
  Check,
  X as CloseIcon,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

// Lucide icon mapping utility
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator: Calculator,
  Atom: Atom,
  BookOpen: BookOpen,
  Languages: Languages,
  MessageCircle: MessageCircle,
  History: HistoryIcon,
  Globe: Globe,
  ShieldAlert: ShieldAlert,
};

export default function Subjects() {
  const {
    bookmarks,
    toggleBookmark,
    completedChapters,
    completeChapter,
    addQuizScore,
    triggerConfetti,
  } = useApp();

  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);
  const [selectedChapId, setSelectedChapId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"notes" | "videos" | "papers" | "mcqs">("notes");

  // Video modal state
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null);

  // MCQ state variables
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScoreLocal, setQuizScoreLocal] = useState(0);

  // Active Subject & Chapter details
  const activeSubject = subjectsData.find((s) => s.id === selectedSubId);
  const activeChapter = activeSubject?.chapters.find((c) => c.id === selectedChapId) || activeSubject?.chapters[0];

  const handleSubjectSelect = (subId: string) => {
    setSelectedSubId(subId);
    const sub = subjectsData.find((s) => s.id === subId);
    setSelectedChapId(sub?.chapters[0]?.id || null);
    setActiveTab("notes");
    resetQuiz();
  };

  const handleChapterSelect = (chapId: string) => {
    setSelectedChapId(chapId);
    resetQuiz();
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScoreLocal(0);
  };

  const selectAnswer = (mcqId: string, index: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: index }));
  };

  const submitQuiz = () => {
    if (!activeChapter || quizSubmitted) return;
    let score = 0;
    activeChapter.mcqs.forEach((mcq) => {
      if (selectedAnswers[mcq.id] === mcq.answerIndex) {
        score += 1;
      }
    });
    setQuizScoreLocal(score);
    setQuizSubmitted(true);
    addQuizScore(activeSubject?.id || "general", score, activeChapter.mcqs.length);
    if (score === activeChapter.mcqs.length) {
      triggerConfetti();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!selectedSubId ? (
          /* SUBJECT GRID VIEW */
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">SSC Board Subjects</h2>
              <p className="text-sm font-semibold text-slate-400">Choose a subject to explore textbook chapters, notes, summaries, and MCQs.</p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {subjectsData.map((sub) => {
                const IconComponent = IconMap[sub.icon] || BookOpen;
                const totalChapters = sub.chapters.length;
                const completedCount = sub.chapters.filter((c) => completedChapters.includes(c.id)).length;
                
                return (
                  <motion.button
                    key={sub.id}
                    variants={cardVariants}
                    onClick={() => handleSubjectSelect(sub.id)}
                    whileHover={{ y: -8 }}
                    className={`w-full text-left p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 shadow-sm flex flex-col justify-between h-56 transition-all group`}
                  >
                    <div className="flex items-start justify-between w-full">
                      <div className={`w-12 h-12 rounded-2xl ${sub.bgColor} border ${sub.borderColor} flex items-center justify-center`}>
                        <IconComponent className={`w-6 h-6 ${sub.textColor}`} />
                      </div>
                      <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider">SSC</span>
                    </div>

                    <div className="space-y-3 mt-4 w-full">
                      <div>
                        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-purple transition-colors">
                          {sub.name}
                        </h3>
                        <p className="text-xs font-bold text-slate-400">Maharashtra State Board</p>
                      </div>
                      
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                          <span>Progress</span>
                          <span>{completedCount}/{totalChapters} Chapters</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                          <div
                            className="h-full bg-brand-green transition-all"
                            style={{ width: `${(completedCount / (totalChapters || 1)) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        ) : (
          /* SUBJECT DETAIL STUDY HUB VIEW */
          <motion.div
            key="details"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Header / Back Controller */}
            <div className="col-span-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setSelectedSubId(null)}
                className="inline-flex items-center gap-2 font-black text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" /> Back to Subjects
              </button>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${activeSubject?.bgColor} flex items-center justify-center border ${activeSubject?.borderColor}`}>
                  {activeSubject && IconMap[activeSubject.icon] && (
                    <span className={activeSubject.textColor}>
                      {React.createElement(IconMap[activeSubject.icon], { className: "w-5 h-5" })}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">{activeSubject?.name}</h2>
              </div>
            </div>

            {/* Left side panel: Chapters list (col-span-4) */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Chapters</h3>
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                {activeSubject?.chapters.map((chap) => {
                  const isSelected = chap.id === activeChapter?.id;
                  const isBookmarked = bookmarks.includes(chap.id);
                  const isCompleted = completedChapters.includes(chap.id);
                  
                  return (
                    <div
                      key={chap.id}
                      onClick={() => handleChapterSelect(chap.id)}
                      className={`cursor-pointer p-4 rounded-2xl border text-left transition-all relative flex flex-col gap-2 ${
                        isSelected
                          ? "bg-white dark:bg-slate-900 border-brand-blue dark:border-brand-purple shadow-sm ring-1 ring-brand-blue"
                          : "bg-white/40 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-black text-slate-450 dark:text-slate-500 uppercase">
                          Chapter {activeSubject.chapters.indexOf(chap) + 1}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isCompleted && (
                            <span className="text-[10px] font-black text-brand-green px-1.5 py-0.5 bg-brand-green/10 rounded-md">
                              Completed
                            </span>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(chap.id);
                            }}
                            className={`p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                              isBookmarked ? "text-brand-orange" : "text-slate-300 hover:text-slate-400"
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                        {chap.name}
                      </h4>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side panel: Interactive Tabs & Content (col-span-8) */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm min-h-[500px] flex flex-col justify-between">
              {activeChapter ? (
                <div className="space-y-6">
                  {/* Title & Complete Toggle */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">{activeChapter.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 font-semibold">{activeChapter.description}</p>
                    </div>
                    <div>
                      {!completedChapters.includes(activeChapter.id) ? (
                        <button
                          onClick={() => completeChapter(activeChapter.id)}
                          className="px-4 py-2 bg-brand-green text-white font-extrabold text-xs rounded-xl shadow-md hover:scale-105 transition-all btn-playful-green"
                          style={{ backgroundColor: "var(--brand-green)", borderBottomColor: "var(--brand-green-dark)" }}
                        >
                          Mark Chapter Complete (+100 XP)
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 dark:bg-green-950/20 text-brand-green border border-green-200 dark:border-green-800/40 rounded-xl text-xs font-black">
                          <Check className="w-4 h-4" /> Learned & Completed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Tabs Selector */}
                  <div className="flex gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 overflow-x-auto">
                    {[
                      { id: "notes", name: "Textbook Notes", icon: BookOpen },
                      { id: "videos", name: "Video Lessons", icon: Play },
                      { id: "mcqs", name: "Practice Quiz", icon: HelpCircle },
                      { id: "papers", name: "Board PYQs", icon: FileText },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id as any);
                          if (tab.id === "mcqs") resetQuiz();
                        }}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
                          activeTab === tab.id
                            ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white font-black"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        }`}
                      >
                        <tab.icon className="w-4 h-4" />
                        <span>{tab.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Tab Render Content */}
                  <div className="py-2 flex-1">
                    {/* 1. NOTES TAB */}
                    {activeTab === "notes" && (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          {activeChapter.notes.map((n, i) => (
                            <div key={i} className="space-y-1.5">
                              <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-250 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-brand-blue rounded-full" /> {n.title}
                              </h4>
                              <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400 pl-3.5">
                                {n.content}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Special Formula Summary card */}
                        {activeChapter.formulas && activeChapter.formulas.length > 0 && (
                          <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-800/40 space-y-2 mt-4">
                            <h4 className="font-black text-xs text-brand-blue uppercase tracking-wider">Formula Cheat Sheet</h4>
                            <ul className="space-y-1.5">
                              {activeChapter.formulas.map((f, idx) => (
                                <li key={idx} className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                  <span>✨</span> {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 2. VIDEOS TAB */}
                    {activeTab === "videos" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeChapter.videos.map((vid, idx) => (
                          <div
                            key={idx}
                            onClick={() => setActiveVideo(vid)}
                            className="group cursor-pointer border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/40 dark:bg-slate-950/20 hover:border-brand-blue/50 hover:shadow-sm transition-all"
                          >
                            <div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                              <span className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </span>
                            </div>
                            <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 leading-snug group-hover:text-brand-blue">
                              {vid.title}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-bold mt-1">Duration: {vid.duration}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 3. MCQ PRACTICE TAB */}
                    {activeTab === "mcqs" && (
                      <div className="space-y-6">
                        <div className="space-y-5">
                          {activeChapter.mcqs.map((mcq, mIdx) => {
                            const selectedIdx = selectedAnswers[mcq.id];
                            
                            return (
                              <div
                                key={mcq.id}
                                className="p-4 border border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-950/20 rounded-2xl space-y-3"
                              >
                                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-250">
                                  Q{mIdx + 1}. {mcq.question}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {mcq.options.map((opt, oIdx) => {
                                    const isSelected = selectedIdx === oIdx;
                                    const isCorrect = mcq.answerIndex === oIdx;
                                    
                                    let optionStyle = "border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-850";
                                    if (isSelected) {
                                      optionStyle = "border-brand-blue dark:border-brand-purple bg-brand-blue/5 dark:bg-brand-blue/10";
                                    }
                                    if (quizSubmitted) {
                                      if (isCorrect) {
                                        optionStyle = "border-brand-green bg-brand-green/10 text-brand-green-dark dark:text-brand-green";
                                      } else if (isSelected) {
                                        optionStyle = "border-brand-red bg-brand-red/10 text-brand-red dark:text-red-400";
                                      } else {
                                        optionStyle = "border-slate-200 dark:border-slate-850 opacity-40";
                                      }
                                    }

                                    return (
                                      <button
                                        key={oIdx}
                                        onClick={() => selectAnswer(mcq.id, oIdx)}
                                        disabled={quizSubmitted}
                                        className={`w-full text-left px-4 py-2.5 border rounded-xl text-xs font-bold transition-all flex items-center justify-between ${optionStyle}`}
                                      >
                                        <span>{opt}</span>
                                        {quizSubmitted && isCorrect && <Check className="w-4 h-4 text-brand-green" />}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Explanation block after submit */}
                                {quizSubmitted && (
                                  <div className="mt-3 p-3 bg-white dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-700/30 text-[10px] text-slate-500 leading-relaxed dark:text-slate-400">
                                    <span className="font-extrabold text-brand-blue">Explanation: </span> {mcq.explanation}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Submit Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                          <div>
                            {quizSubmitted && (
                              <p className="text-sm font-black flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-brand-yellow" />
                                Your Score: {quizScoreLocal} / {activeChapter.mcqs.length} correct! (+{quizScoreLocal * 20} XP)
                              </p>
                            )}
                          </div>
                          {!quizSubmitted ? (
                            <button
                              onClick={submitQuiz}
                              disabled={Object.keys(selectedAnswers).length < activeChapter.mcqs.length}
                              className="px-5 py-2.5 bg-brand-blue text-white font-extrabold text-xs rounded-xl shadow-md disabled:opacity-50 transition-all hover:scale-103 active:scale-95"
                            >
                              Check Answers
                            </button>
                          ) : (
                            <button
                              onClick={resetQuiz}
                              className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold text-xs rounded-xl hover:bg-slate-50 transition-all active:scale-95"
                            >
                              Retry Quiz
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* 4. PYQS TAB */}
                    {activeTab === "papers" && (
                      <div className="space-y-4">
                        {activeChapter.previousPapers.map((pap, idx) => (
                          <div
                            key={idx}
                            className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/20 dark:bg-slate-950/10 space-y-2"
                          >
                            <div className="flex justify-between items-center text-[10px] font-black text-slate-400">
                              <span>MAHARASHTRA BOARD ({pap.year})</span>
                              <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-850 rounded-md">{pap.marks} Marks</span>
                            </div>
                            <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-250 leading-relaxed">
                              {pap.question}
                            </h4>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400 text-center py-12">No chapter available.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating simulated YouTube video player modal */}
      <AnimatePresence>
        {activeVideo && (
          <>
            <div
              className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4"
              onClick={() => setActiveVideo(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-50 p-4 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between text-white border-b border-slate-800 pb-2">
                  <h3 className="font-extrabold text-sm truncate pr-4">{activeVideo.title}</h3>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>
                {/* Embedded Video Mock Box */}
                <div className="aspect-video bg-black rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center relative">
                  {/* YouTube Simulated Embed */}
                  <iframe
                    className="w-full h-full"
                    src={activeVideo.url}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 font-bold">
                  <span>Class: SSC Maharashtra Board</span>
                  <span className="text-brand-green flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 fill-current" /> Verified Video Lesson
                  </span>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

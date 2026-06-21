"use client";

import { useApp } from "@/context/AppContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Plus,
  BarChart,
  BookOpen,
  CheckCircle,
  HelpCircle,
  FileText,
  UserCheck,
} from "lucide-react";

interface AdminQuestion {
  subject: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answerIdx: number;
}

export default function AdminPanel() {
  const { triggerConfetti } = useApp();

  const [subject, setSubject] = useState("math");
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [answerIdx, setAnswerIdx] = useState(0);

  const [questionsList, setQuestionsList] = useState<AdminQuestion[]>([]);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !optionA.trim() || !optionB.trim()) return;

    const newQ: AdminQuestion = {
      subject,
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      answerIdx,
    };

    setQuestionsList((prev) => [newQ, ...prev]);
    setQuestion("");
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setAnswerIdx(0);
    setSuccessMsg(true);
    triggerConfetti();

    setTimeout(() => setSuccessMsg(false), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Teacher Admin Panel <Shield className="w-5 h-5 text-red-500" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Manage Board syllabus content, create quiz questions, and view student cohort analytics.</p>
      </div>

      {/* Admin KPI stats block */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Students", value: "148 Enrolled", icon: UserCheck, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/20" },
          { title: "Active Quizzes", value: "32 Online", icon: HelpCircle, color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/20" },
          { title: "Printed Exams", value: "542 Papers", icon: FileText, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950/20" },
          { title: "Average Class Score", value: "78% Accuracy", icon: BarChart, color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-950/20" },
        ].map((card, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 hover:scale-103 transition-transform"
          >
            <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center`}>
              <card.icon className={`w-5.5 h-5.5 ${card.color}`} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase tracking-wide">
                {card.title}
              </p>
              <p className="text-lg font-black text-slate-900 dark:text-white mt-0.5 font-sans">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side Form: Create Question (col-span-7) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <Plus className="w-5 h-5 text-brand-blue" /> Create Quiz Question
          </h3>

          <form onSubmit={handleCreateQuestion} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Subject */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                >
                  <option value="math">Mathematics</option>
                  <option value="science">Science & Tech</option>
                  <option value="english">English</option>
                  <option value="marathi">Marathi</option>
                  <option value="hindi">Hindi</option>
                  <option value="history">History</option>
                  <option value="geography">Geography</option>
                  <option value="civics">Civics</option>
                </select>
              </div>

              {/* Answer idx */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Correct Option</label>
                <select
                  value={answerIdx}
                  onChange={(e) => setAnswerIdx(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Question Prompt</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Enter board practice question prompt..."
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-blue"
              />
            </div>

            {/* Choices Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Option A", val: optionA, set: setOptionA },
                { label: "Option B", val: optionB, set: setOptionB },
                { label: "Option C", val: optionC, set: setOptionC },
                { label: "Option D", val: optionD, set: setOptionD },
              ].map((opt, idx) => (
                <div key={idx} className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400">{opt.label}</label>
                  <input
                    type="text"
                    value={opt.val}
                    onChange={(e) => opt.set(e.target.value)}
                    placeholder={`Enter choice...`}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs bg-slate-50 dark:bg-slate-955 text-slate-800 dark:text-slate-200 focus:outline-none"
                  />
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <button
              type="submit"
              className="w-full py-3 bg-brand-blue hover:bg-brand-blue/90 text-white font-extrabold text-xs rounded-2xl shadow-md shadow-brand-blue/10 active:scale-98 transition-transform"
            >
              Add Question to Live Database
            </button>
          </form>

          {/* Success messages */}
          <AnimatePresence>
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/40 rounded-xl text-xs font-bold text-brand-green flex items-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4 fill-current" /> Question added to live question bank catalog!
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Added Questions Logs (col-span-5) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <BookOpen className="w-5 h-5 text-brand-purple" /> Question Catalog Log
          </h3>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {questionsList.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No questions added yet. Use the creator form to add questions.</p>
            ) : (
              questionsList.map((q, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/20 rounded-2xl space-y-2 text-xs"
                >
                  <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase">
                    <span>SUBJECT: {q.subject}</span>
                    <span className="text-brand-green">Correct: OPT {String.fromCharCode(65 + q.answerIdx)}</span>
                  </div>
                  <h4 className="font-bold text-slate-850 dark:text-slate-200 leading-snug">
                    {q.question}
                  </h4>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

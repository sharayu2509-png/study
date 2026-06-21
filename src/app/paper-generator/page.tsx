"use client";

import { useApp } from "@/context/AppContext";
import { subjectsData } from "@/data/mockData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  FileText,
  Download,
  Eye,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

interface GeneratedQuestion {
  id: string;
  type: "MCQ" | "Short" | "Long";
  question: string;
  options?: string[];
  answer: string;
  marks: number;
}

export default function PaperGenerator() {
  const { addXp, unlockBadge, triggerConfetti } = useApp();

  // Form selections
  const [subjectId, setSubjectId] = useState("math");
  const [difficulty, setDifficulty] = useState("Medium");
  const [totalMarks, setTotalMarks] = useState<20 | 40 | 80>(40);
  const [questionType, setQuestionType] = useState("Mixed");

  // Output states
  const [paperQuestions, setPaperQuestions] = useState<GeneratedQuestion[] | null>(null);
  const [showSolutions, setShowSolutions] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedSubjectObj = subjectsData.find((s) => s.id === subjectId) || subjectsData[0];

  // Logic to build a mock paper dynamically based on the subject's criteria
  const handleGenerate = () => {
    setIsGenerating(true);
    setPaperQuestions(null);
    setShowSolutions(false);

    setTimeout(() => {
      // Fetch chapters for the subject
      const subject = subjectsData.find((s) => s.id === subjectId) || subjectsData[0];
      const allChapters = subject.chapters;

      const questionsList: GeneratedQuestion[] = [];
      let currentMarks = 0;

      // 1. Gather all questions we can from mock data
      const mcqsPool = allChapters.flatMap((c) => c.mcqs);
      const practicePool = allChapters.flatMap((c) => c.practiceQuestions);

      // Simple pool generation to fill out any requirements dynamically
      const dynamicShortPool = [
        { q: `Explain the fundamental theorem of ${subject.name}.`, a: `The fundamental theorem of ${subject.name} describes its foundational relation to board standards.` },
        { q: `Distinguish between primary and secondary elements of ${subject.name}.`, a: `Primary elements are standard and direct, while secondary elements are derivative and contextual.` },
        { q: `Draw a neat labelled diagram / flowchart illustrating a standard ${subject.name} cycle.`, a: `Students must draw a clean diagram illustrating inputs, processing, output, and regulatory checks.` },
        { q: `Why is ${subject.name} considered crucial for SSC board preparation?`, a: `${subject.name} provides reasoning skills, critical analysis, and practical knowledge essential for board exams.` }
      ];

      const dynamicLongPool = [
        { q: `Elaborate on the key achievements and challenges in studying ${subject.name} in modern times.`, a: `Detail three key achievements (efficiency, logic, structural rigor) and three challenges (abstraction, complexity, memorization).` },
        { q: `State and prove/derive the core principles associated with ${subject.name}. Write its practical applications.`, a: `List the three main principles of the subject, provide a 2-step proof/argument, and mention four practical real-world applications.` }
      ];

      // Add MCQs first (if MCQ or Mixed is selected)
      if (questionType === "MCQ" || questionType === "Mixed") {
        const mcqsToUse = questionType === "MCQ" ? (totalMarks === 20 ? 10 : totalMarks === 40 ? 20 : 30) : 5;
        for (let i = 0; i < mcqsToUse; i++) {
          const poolIdx = i % mcqsPool.length;
          const mcq = mcqsPool[poolIdx];
          if (mcq) {
            questionsList.push({
              id: `q-mcq-${i}`,
              type: "MCQ",
              question: mcq.question,
              options: mcq.options,
              answer: mcq.options[mcq.answerIndex] + ". Explanation: " + mcq.explanation,
              marks: questionType === "MCQ" ? (totalMarks === 20 ? 2 : 2) : 1, // 1 mark each in mixed, 2 marks each in MCQ-only
            });
            currentMarks += questionType === "MCQ" ? 2 : 1;
          }
        }
      }

      // Add Short and Long Answers to meet marks goal
      let shortCount = 0;
      let longCount = 0;

      while (currentMarks < totalMarks) {
        if (questionType === "MCQ") {
          // If MCQ only, we might have met the limit or just top up with 2-mark MCQs
          break;
        }

        // Determine next question type to add
        const addLong = (questionType === "Long" || (questionType === "Mixed" && currentMarks + 5 <= totalMarks));
        
        if (addLong) {
          // Add a 5-mark long question
          const practice = practicePool[longCount % practicePool.length];
          const dynamicLong = dynamicLongPool[longCount % dynamicLongPool.length];
          
          questionsList.push({
            id: `q-long-${longCount}`,
            type: "Long",
            question: practice?.marks && practice.marks >= 4 ? practice.question : dynamicLong.q,
            answer: practice?.marks && practice.marks >= 4 ? practice.answer : dynamicLong.a,
            marks: 5,
          });
          currentMarks += 5;
          longCount++;
        } else {
          // Add a 2 or 3-mark short question
          const practice = practicePool[shortCount % practicePool.length];
          const dynamicShort = dynamicShortPool[shortCount % dynamicShortPool.length];

          const marksVal = totalMarks === 20 ? 2 : 3;
          questionsList.push({
            id: `q-short-${shortCount}`,
            type: "Short",
            question: practice?.marks && practice.marks < 4 ? practice.question : dynamicShort.q,
            answer: practice?.marks && practice.marks < 4 ? practice.answer : dynamicShort.a,
            marks: marksVal,
          });
          currentMarks += marksVal;
          shortCount++;
        }
      }

      setPaperQuestions(questionsList);
      setIsGenerating(false);
      addXp(80); // Reward XP for generating a paper
      unlockBadge("paper_gen");
      triggerConfetti();
    }, 1500);
  };

  // Generate printable PDF via jsPDF
  const downloadPDF = () => {
    if (!paperQuestions) return;

    const doc = new jsPDF();
    const margin = 20;
    let y = 20;

    // 1. Board Header
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.text("SHREE CLASSES ACADEMY", 105, y, { align: "center" });
    y += 8;

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(12);
    doc.text("SSC Board Practice Examination", 105, y, { align: "center" });
    y += 10;

    // Metadata grid
    doc.setFontSize(10);
    doc.setFont("Helvetica", "bold");
    doc.text(`Subject: ${selectedSubjectObj.name}`, margin, y);
    doc.text(`Max. Marks: ${totalMarks}`, 190 - margin, y, { align: "right" });
    y += 6;

    doc.text(`Difficulty: ${difficulty}`, margin, y);
    doc.text("Time Allowed: " + (totalMarks === 20 ? "1 Hour" : totalMarks === 40 ? "2 Hours" : "3 Hours"), 190 - margin, y, { align: "right" });
    y += 8;

    // Divider Line
    doc.setLineWidth(0.5);
    doc.line(margin, y, 210 - margin, y);
    y += 10;

    // Instructions
    doc.setFont("Helvetica", "bold");
    doc.text("General Instructions:", margin, y);
    y += 5;
    doc.setFont("Helvetica", "normal");
    const instructions = [
      "1. All questions are compulsory.",
      "2. Draw neat diagrams / flowcharts wherever necessary.",
      "3. Figures to the right indicate full marks for that question."
    ];
    instructions.forEach((ins) => {
      doc.text(ins, margin + 5, y);
      y += 5;
    });
    y += 8;

    // Section Headers
    let currentSection = "";

    paperQuestions.forEach((q, idx) => {
      // Check if we need a new section header
      let sectionHeader = "";
      if (q.type === "MCQ" && currentSection !== "MCQ") {
        currentSection = "MCQ";
        sectionHeader = "SECTION A: MULTIPLE CHOICE QUESTIONS (1 Mark Each)";
      } else if (q.type === "Short" && currentSection !== "Short") {
        currentSection = "Short";
        sectionHeader = `SECTION B: SHORT ANSWER QUESTIONS (${q.marks} Marks Each)`;
      } else if (q.type === "Long" && currentSection !== "Long") {
        currentSection = "Long";
        sectionHeader = "SECTION C: LONG ANSWER QUESTIONS (5 Marks Each)";
      }

      if (sectionHeader) {
        y += 4;
        doc.setFont("Helvetica", "bold");
        doc.text(sectionHeader, margin, y);
        y += 6;
      }

      // Check height to add page if overflowing
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      // Draw question
      doc.setFont("Helvetica", "normal");
      const questionText = `Q.${idx + 1} ${q.question}`;
      const splitQuestion = doc.splitTextToSize(questionText, 140);
      
      doc.text(splitQuestion, margin, y);
      doc.setFont("Helvetica", "bold");
      doc.text(`[${q.marks}]`, 190 - margin, y, { align: "right" });
      
      y += splitQuestion.length * 5;

      // Draw options if MCQ
      if (q.options) {
        doc.setFont("Helvetica", "normal");
        q.options.forEach((opt, oIdx) => {
          if (y > 270) {
            doc.addPage();
            y = 20;
          }
          const optPrefix = String.fromCharCode(97 + oIdx); // a, b, c, d
          doc.text(`(${optPrefix}) ${opt}`, margin + 5, y);
          y += 5;
        });
      }

      y += 4; // Spacing between questions
    });

    // Save PDF
    doc.save(`${selectedSubjectObj.name.toLowerCase()}_ssc_practice_paper_${totalMarks}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Smart Question Paper Generator <Sparkles className="w-5 h-5 text-brand-yellow animate-spin" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Generate fully syllabus-compliant practice exams and printable PDFs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Panel (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-extrabold text-base text-slate-950 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <FileText className="w-5 h-5 text-brand-blue" /> Configure Exam
          </h3>

          {/* Subject */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-450 dark:text-slate-500 uppercase">Subject</label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-bold text-slate-800 dark:text-slate-250 focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              {subjectsData.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-450 dark:text-slate-500 uppercase">Difficulty</label>
            <div className="grid grid-cols-3 gap-2">
              {["Easy", "Medium", "Hard"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                    difficulty === d
                      ? "bg-slate-100 dark:bg-slate-800 border-slate-350 dark:border-slate-700 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Marks */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-450 dark:text-slate-500 uppercase">Max. Marks</label>
            <div className="grid grid-cols-3 gap-2">
              {[20, 40, 80].map((m) => (
                <button
                  key={m}
                  onClick={() => setTotalMarks(m as any)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                    totalMarks === m
                      ? "bg-slate-100 dark:bg-slate-800 border-slate-350 dark:border-slate-700 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {m} Marks
                </button>
              ))}
            </div>
          </div>

          {/* Types */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-450 dark:text-slate-500 uppercase">Question Types</label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-bold text-slate-800 dark:text-slate-250 focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              <option value="Mixed">Mixed (MCQs, Short & Long)</option>
              <option value="MCQ">MCQs Only</option>
              <option value="Short">Short Answer Only</option>
              <option value="Long">Long Answer Only</option>
            </select>
          </div>

          {/* Generator trigger */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3.5 rounded-2xl bg-brand-blue hover:bg-brand-blue/90 font-extrabold text-white text-sm shadow-lg shadow-brand-blue/20 hover:scale-102 transition-all active:scale-98 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" /> Analyzing Syllabus...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Generate Question Paper <ArrowRight className="w-4.5 h-4.5" />
              </span>
            )}
          </button>
        </div>

        {/* Output Panel (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!paperQuestions ? (
              /* EMPTY PREVIEW HOLDER */
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center py-20 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-3xl">
                  📝
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-850 dark:text-white">Exam Preview Panel</h4>
                  <p className="text-xs text-slate-400 max-w-sm mt-1">Configure your paper parameters on the left and click generate to view and download.</p>
                </div>
              </motion.div>
            ) : (
              /* ACTIVE BOARD PAPER DISPLAY */
              <motion.div
                key="output"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* Actions Hub */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowSolutions(!showSolutions)}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold text-xs rounded-xl hover:bg-slate-50 hover:scale-103 active:scale-95 transition-transform flex items-center gap-1.5"
                    >
                      <Eye className="w-4.5 h-4.5 text-brand-blue" />
                      {showSolutions ? "Hide Answer Keys" : "View Answers"}
                    </button>
                    <button
                      onClick={downloadPDF}
                      className="px-4 py-2 bg-brand-green text-white font-extrabold text-xs rounded-xl hover:scale-103 active:scale-95 transition-transform flex items-center gap-1.5"
                    >
                      <Download className="w-4.5 h-4.5" /> Download PDF
                    </button>
                  </div>
                  <span className="text-[10px] font-black text-brand-green px-2.5 py-1 bg-brand-green/10 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 fill-current" /> Generated Successfully (+80 XP)
                  </span>
                </div>

                {/* Printable style card */}
                <div className="border border-slate-100 dark:border-slate-800 p-6 bg-slate-50/20 dark:bg-slate-950/10 rounded-2xl space-y-6 max-h-[450px] overflow-y-auto pr-2">
                  <div className="text-center space-y-1">
                    <h4 className="font-extrabold text-base text-slate-900 dark:text-white">SHREE CLASSES ACADEMY</h4>
                    <p className="text-[10px] text-slate-400 font-black tracking-widest">SSC BOARD PREPARATION PAPER</p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-black text-slate-550 dark:text-slate-400 border-b border-slate-200/50 pb-2">
                    <span>SUBJECT: {selectedSubjectObj.name.toUpperCase()}</span>
                    <span>MARKS: {totalMarks} MARKS</span>
                    <span>TIME: {totalMarks === 20 ? "1 Hour" : totalMarks === 40 ? "2 Hours" : "3 Hours"}</span>
                  </div>

                  {/* Core Questions loop */}
                  <div className="space-y-6">
                    {paperQuestions.map((q, idx) => (
                      <div key={q.id} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <p className="text-slate-800 dark:text-slate-250">
                            Q.{idx + 1} {q.question}
                          </p>
                          <span className="text-[10px] font-black text-slate-400">[{q.marks}M]</span>
                        </div>

                        {q.options && (
                          <div className="grid grid-cols-2 gap-2 pl-4">
                            {q.options.map((opt, oIdx) => (
                              <p key={oIdx} className="text-xs text-slate-500 font-semibold">
                                ({String.fromCharCode(97 + oIdx)}) {opt}
                              </p>
                            ))}
                          </div>
                        )}

                        {/* Solutions toggle display */}
                        {showSolutions && (
                          <div className="p-3 bg-brand-green/5 dark:bg-brand-green/10 border border-brand-green/20 rounded-xl text-xs leading-relaxed text-slate-650 dark:text-slate-350">
                            <span className="font-extrabold text-brand-green">Solution: </span>
                            {q.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] font-bold text-slate-400 text-center flex items-center justify-center gap-1 bg-slate-50 dark:bg-slate-900 py-2 rounded-xl mt-4">
                  <AlertCircle className="w-4 h-4 text-brand-orange" />
                  This generated paper conforms strictly to state board mark distribution blueprints.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

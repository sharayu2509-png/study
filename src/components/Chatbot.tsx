"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Brain } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function Chatbot() {
  const { addXp } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-init",
      sender: "bot",
      text: "Hey there! I am Shreeya, your AI Study Assistant. 🤖 How can I help you study for your SSC exams today?",
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `m-u-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");

    // Simulate bot thinking and replying
    setTimeout(() => {
      let botText = "";
      const lower = text.toLowerCase();

      if (lower.includes("cramer") || lower.includes("linear")) {
        botText = "Cramer's Rule is a formula used to solve systems of linear equations using determinants: x = Dx / D and y = Dy / D. Remember, D cannot equal 0! 📈 Try viewing the Mathematics section for a full lesson.";
      } else if (lower.includes("gravitation") || lower.includes("kepler")) {
        botText = "Kepler's 1st Law states that planetary orbits are ellipses with the Sun at one focus. 🪐 Newton built on this to formulate the Universal Law of Gravitation: F = G * m1 * m2 / d². Study Kepler in our Science subjects page!";
      } else if (lower.includes("xp") || lower.includes("level")) {
        botText = "You earn XP (Experience Points) by completing daily goals, solving MCQ practice quizzes, and finishing subject chapters! 🏆 Gaining 300 XP levels you up. Go study to get stronger!";
      } else if (lower.includes("joke")) {
        const jokes = [
          "Why did the student eat their math homework? Because the teacher said it was a piece of cake! 🍰",
          "Parallel lines have so much in common. It’s a shame they’ll never meet! 📐",
          "Why was the cell phone wearing glasses? It lost its contacts! 📱",
        ];
        botText = jokes[Math.floor(Math.random() * jokes.length)];
      } else if (lower.includes("motivation") || lower.includes("study")) {
        botText = "Remember: 'Success is the sum of small efforts, repeated day in and day out.' You are studying for your SSC board exams, and every page you read brings you closer to your goals! 🌟 You got this!";
      } else {
        botText = "That's a great question! I recommend checking out our Study Materials for that chapter or generating a Custom Question Paper to test your knowledge. 📚 Let me know if you want a joke or a motivational quote!";
      }

      const botMsg: Message = {
        id: `m-b-${Date.now()}`,
        sender: "bot",
        text: botText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      addXp(10); // Reward minor XP for asking questions!
    }, 1000);
  };

  const chips = [
    "What is Cramer's rule?",
    "Tell me a study joke!",
    "Give me study motivation",
    "How do I earn XP?",
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            className="w-[90vw] sm:w-[380px] h-[500px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-blue to-brand-purple p-4 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg animate-pulse">
                  🤖
                </div>
                <div>
                  <h3 className="font-extrabold text-sm flex items-center gap-1.5">
                    Shreeya AI Assistant <Sparkles className="w-3.5 h-3.5" />
                  </h3>
                  <p className="text-[10px] text-white/80 font-medium">Online • Earn 10 XP per question</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-slate-950">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm font-semibold shadow-sm ${
                      m.sender === "user"
                        ? "bg-brand-blue text-white rounded-tr-none"
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700/50 rounded-tl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Prompt Chips */}
            <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2 overflow-x-auto scrollbar-none py-2">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => handleSend(c)}
                  className="flex-shrink-0 px-3 py-1 bg-white dark:bg-slate-850 hover:bg-slate-50 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-full text-xs font-bold transition-all whitespace-nowrap"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask your SSC query..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend(inputVal)}
                className="flex-1 px-4 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
              />
              <button
                onClick={() => handleSend(inputVal)}
                className="p-2.5 bg-brand-blue text-white rounded-xl hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-gradient-to-tr from-brand-blue to-brand-purple text-white rounded-full flex items-center justify-center shadow-xl shadow-brand-blue/30 hover:shadow-brand-blue/50 transition-all border-4 border-white dark:border-slate-900 focus:outline-none relative group animate-float"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span className="absolute top-[-3px] right-[-3px] flex h-4.5 w-4.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-brand-green text-[9px] font-black items-center justify-center text-white">AI</span>
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}

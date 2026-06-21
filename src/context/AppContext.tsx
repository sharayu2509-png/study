"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  name: string;
  email: string;
  role: "student" | "parent" | "teacher";
}

export interface DailyTask {
  id: string;
  text: string;
  xpReward: number;
  completed: boolean;
}

export interface TimetableDay {
  morning: string;
  afternoon: string;
  evening: string;
}

export interface QuizScore {
  subjectId: string;
  score: number;
  total: number;
  date: string;
}

interface AppContextProps {
  user: User | null;
  darkMode: boolean;
  xp: number;
  level: number;
  streak: number;
  dailyStreakActive: boolean;
  unlockedBadges: string[];
  bookmarks: string[];
  completedChapters: string[];
  dailyTasks: DailyTask[];
  timetable: Record<string, TimetableDay>;
  quizScores: QuizScore[];
  confettiTrigger: boolean;
  login: (name: string, email: string, role: "student" | "parent" | "teacher") => void;
  logout: () => void;
  toggleDarkMode: () => void;
  addXp: (amount: number) => void;
  unlockBadge: (badgeId: string) => void;
  toggleBookmark: (chapterId: string) => void;
  completeChapter: (chapterId: string) => void;
  toggleTask: (taskId: string) => void;
  addTask: (text: string, xpReward: number) => void;
  updateTimetableSlot: (day: string, slot: "morning" | "afternoon" | "evening", subjectId: string) => void;
  addQuizScore: (subjectId: string, score: number, total: number) => void;
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

const defaultTimetable: Record<string, TimetableDay> = {
  Monday: { morning: "math", afternoon: "science", evening: "english" },
  Tuesday: { morning: "history", afternoon: "geography", evening: "marathi" },
  Wednesday: { morning: "math", afternoon: "civics", evening: "hindi" },
  Thursday: { morning: "science", afternoon: "english", evening: "marathi" },
  Friday: { morning: "math", afternoon: "geography", evening: "hindi" },
  Saturday: { morning: "science", afternoon: "history", evening: "civics" },
  Sunday: { morning: "revision", afternoon: "quiz", evening: "free" },
};

const defaultTasks: DailyTask[] = [
  { id: "task-1", text: "Complete 1 Science Quiz", xpReward: 50, completed: false },
  { id: "task-2", text: "Read 'Cramer's Rule' formulas", xpReward: 30, completed: false },
  { id: "task-3", text: "Maintain Pomodoro for 25 mins", xpReward: 40, completed: false },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    name: "Aryan Sharma",
    email: "aryan@gmail.com",
    role: "student",
  });
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [xp, setXp] = useState<number>(450);
  const [level, setLevel] = useState<number>(2);
  const [streak, setStreak] = useState<number>(5);
  const [dailyStreakActive, setDailyStreakActive] = useState<boolean>(true);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(["streak_3"]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(defaultTasks);
  const [timetable, setTimetable] = useState<Record<string, TimetableDay>>(defaultTimetable);
  const [quizScores, setQuizScores] = useState<QuizScore[]>([
    { subjectId: "math", score: 8, total: 10, date: "2026-06-18" },
    { subjectId: "science", score: 9, total: 10, date: "2026-06-19" },
  ]);
  const [confettiTrigger, setConfettiTrigger] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Sync state from localStorage on mount (prevents SSR hydration error)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("shree_user");
      const storedXp = localStorage.getItem("shree_xp");
      const storedLevel = localStorage.getItem("shree_level");
      const storedStreak = localStorage.getItem("shree_streak");
      const storedBadges = localStorage.getItem("shree_badges");
      const storedBookmarks = localStorage.getItem("shree_bookmarks");
      const storedCompleted = localStorage.getItem("shree_completed_chapters");
      const storedTasks = localStorage.getItem("shree_tasks");
      const storedTimetable = localStorage.getItem("shree_timetable");
      const storedScores = localStorage.getItem("shree_scores");
      const storedDarkMode = localStorage.getItem("shree_dark_mode");

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedXp) setXp(parseInt(storedXp, 10));
      if (storedLevel) setLevel(parseInt(storedLevel, 10));
      if (storedStreak) setStreak(parseInt(storedStreak, 10));
      if (storedBadges) setUnlockedBadges(JSON.parse(storedBadges));
      if (storedBookmarks) setBookmarks(JSON.parse(storedBookmarks));
      if (storedCompleted) setCompletedChapters(JSON.parse(storedCompleted));
      if (storedTasks) setDailyTasks(JSON.parse(storedTasks));
      if (storedTimetable) setTimetable(JSON.parse(storedTimetable));
      if (storedScores) setQuizScores(JSON.parse(storedScores));
      
      const themeIsDark = storedDarkMode === "true" || 
        (!storedDarkMode && window.matchMedia("(prefers-color-scheme: dark)").matches);
      setDarkMode(themeIsDark);
      if (themeIsDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      setIsInitialized(true);
    }
  }, []);

  // Save states to localStorage on change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("shree_user", JSON.stringify(user));
      localStorage.setItem("shree_xp", xp.toString());
      localStorage.setItem("shree_level", level.toString());
      localStorage.setItem("shree_streak", streak.toString());
      localStorage.setItem("shree_badges", JSON.stringify(unlockedBadges));
      localStorage.setItem("shree_bookmarks", JSON.stringify(bookmarks));
      localStorage.setItem("shree_completed_chapters", JSON.stringify(completedChapters));
      localStorage.setItem("shree_tasks", JSON.stringify(dailyTasks));
      localStorage.setItem("shree_timetable", JSON.stringify(timetable));
      localStorage.setItem("shree_scores", JSON.stringify(quizScores));
    }
  }, [user, xp, level, streak, unlockedBadges, bookmarks, completedChapters, dailyTasks, timetable, quizScores, isInitialized]);

  const login = (name: string, email: string, role: "student" | "parent" | "teacher") => {
    setUser({ name, email, role });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("shree_user");
  };

  const toggleDarkMode = () => {
    const newVal = !darkMode;
    setDarkMode(newVal);
    localStorage.setItem("shree_dark_mode", newVal ? "true" : "false");
    if (newVal) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const addXp = (amount: number) => {
    setXp((prevXp) => {
      const nextXp = prevXp + amount;
      const neededForNextLevel = level * 300;
      if (nextXp >= neededForNextLevel) {
        setLevel((prevLvl) => prevLvl + 1);
        triggerConfetti();
        return nextXp - neededForNextLevel;
      }
      return nextXp;
    });
  };

  const unlockBadge = (badgeId: string) => {
    if (!unlockedBadges.includes(badgeId)) {
      setUnlockedBadges((prev) => [...prev, badgeId]);
      triggerConfetti();
    }
  };

  const toggleBookmark = (chapterId: string) => {
    setBookmarks((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const completeChapter = (chapterId: string) => {
    if (!completedChapters.includes(chapterId)) {
      setCompletedChapters((prev) => [...prev, chapterId]);
      addXp(100);
      triggerConfetti();
    }
  };

  const toggleTask = (taskId: string) => {
    setDailyTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const completed = !t.completed;
          if (completed) {
            addXp(t.xpReward);
          }
          return { ...t, completed };
        }
        return t;
      })
    );
  };

  const addTask = (text: string, xpReward: number) => {
    const newTask: DailyTask = {
      id: `task-${Date.now()}`,
      text,
      xpReward,
      completed: false,
    };
    setDailyTasks((prev) => [...prev, newTask]);
  };

  const updateTimetableSlot = (day: string, slot: "morning" | "afternoon" | "evening", subjectId: string) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: subjectId,
      },
    }));
  };

  const addQuizScore = (subjectId: string, score: number, total: number) => {
    const newScore: QuizScore = {
      subjectId,
      score,
      total,
      date: new Date().toISOString().split("T")[0],
    };
    setQuizScores((prev) => [...prev, newScore]);
    addXp(score * 20); // Earn 20 XP per correct answer
    
    // Auto badges check
    if (score === total) {
      if (subjectId === "math") unlockBadge("math-wizard");
    }
  };

  const triggerConfetti = () => {
    setConfettiTrigger(true);
    setTimeout(() => setConfettiTrigger(false), 2000);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        darkMode,
        xp,
        level,
        streak,
        dailyStreakActive,
        unlockedBadges,
        bookmarks,
        completedChapters,
        dailyTasks,
        timetable,
        quizScores,
        confettiTrigger,
        login,
        logout,
        toggleDarkMode,
        addXp,
        unlockBadge,
        toggleBookmark,
        completeChapter,
        toggleTask,
        addTask,
        updateTimetableSlot,
        addQuizScore,
        triggerConfetti,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

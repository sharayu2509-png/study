"use client";

import { useApp } from "@/context/AppContext";
import { badgesList, subjectsData } from "@/data/mockData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Bookmark,
  Award,
  Sparkles,
  Shield,
  Users,
  LogOut,
  Mail,
  GraduationCap,
} from "lucide-react";

export default function Profile() {
  const {
    user,
    login,
    logout,
    xp,
    level,
    unlockedBadges,
    bookmarks,
    toggleBookmark,
  } = useApp();

  const [editName, setEditName] = useState(user?.name || "Aryan Sharma");
  const [editEmail, setEditEmail] = useState(user?.email || "aryan@gmail.com");

  const handleRoleChange = (role: "student" | "parent" | "teacher") => {
    let mockName = "Aryan Sharma";
    let mockEmail = "aryan@gmail.com";

    if (role === "parent") {
      mockName = "Rajesh Sharma (Parent)";
      mockEmail = "rajesh.parent@gmail.com";
    } else if (role === "teacher") {
      mockName = "Shree Guru (Teacher)";
      mockEmail = "shree.teacher@shreeclasses.com";
    }

    login(mockName, mockEmail, role);
    setEditName(mockName);
    setEditEmail(mockEmail);
  };

  // Find bookmarked chapters details
  const bookmarkedChapters = subjectsData.flatMap((sub) =>
    sub.chapters
      .filter((chap) => bookmarks.includes(chap.id))
      .map((chap) => ({ ...chap, subjectName: sub.name, subjectId: sub.id }))
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          Student Profile Hub <User className="w-5 h-5 text-brand-blue" />
        </h2>
        <p className="text-sm font-semibold text-slate-400">Manage your profile, view credentials, and switch simulator portals for testing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Details & Switcher (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-950/20 text-3xl flex items-center justify-center border border-blue-200/40">
                🎓
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-905 dark:text-white leading-tight">
                  {user?.name || "Student Profile"}
                </h3>
                <p className="text-xs text-slate-400 font-bold capitalize mt-0.5">Role: {user?.role || "Visitor"}</p>
              </div>
            </div>

            {/* Profile fields */}
            <div className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Full Name</label>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200">
                  <User className="w-4 h-4 text-slate-400" />
                  <span>{editName}</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Email Address</label>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{editEmail}</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase">Academic Standard</label>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200">
                  <GraduationCap className="w-4 h-4 text-slate-400" />
                  <span>Grade 10 (Secondary School Certificate)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Test portal switch links */}
          <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[10px] font-black text-slate-450 dark:text-slate-500 uppercase tracking-widest">Simulator Role Switcher</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "student", label: "Student", icon: GraduationCap, color: "text-brand-green" },
                { id: "parent", label: "Parent", icon: Users, color: "text-rose-500" },
                { id: "teacher", label: "Teacher", icon: Shield, color: "text-red-500" },
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => handleRoleChange(role.id as any)}
                  className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all ${
                    user?.role === role.id
                      ? "bg-slate-100 dark:bg-slate-800 border-slate-350 dark:border-slate-700 shadow-sm scale-102"
                      : "border-slate-200 dark:border-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <role.icon className={`w-5 h-5 ${role.color} mb-1.5`} />
                  <span className="text-[10px] font-black text-slate-800 dark:text-slate-200">{role.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Bookmarks & Badge cabinet (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Bookmarks Cabinet */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Bookmark className="w-5 h-5 text-brand-orange" /> Saved Bookmarks & Notes
            </h3>

            <div className="space-y-2">
              {bookmarkedChapters.length === 0 ? (
                <div className="text-center py-6 text-xs font-semibold text-slate-400">
                  📚 No bookmarked notes. Bookmark chapters in the Subjects tab to save them here!
                </div>
              ) : (
                bookmarkedChapters.map((bc) => (
                  <div
                    key={bc.id}
                    className="flex items-center justify-between p-3.5 border border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/20 rounded-2xl"
                  >
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-black text-brand-blue">{bc.subjectName}</p>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{bc.name}</h4>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleBookmark(bc.id)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-brand-red rounded-lg transition-colors"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                      <a
                        href="/subjects"
                        className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 font-extrabold text-[10px] rounded-xl transition-all"
                      >
                        Open notes
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Badges Cabinet summary */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-450 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Award className="w-5 h-5 text-brand-yellow" /> Badge Showcase
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {badgesList.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-between min-h-[110px] transition-all ${
                      isUnlocked
                        ? "bg-slate-50/50 dark:bg-slate-950/20 border-slate-200 dark:border-slate-800 hover:scale-103"
                        : "bg-slate-50/10 dark:bg-slate-955/5 border-slate-100 dark:border-slate-900/60 opacity-30 select-none"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${badge.color} text-white flex items-center justify-center text-lg font-bold shadow-md`}>
                      🏆
                    </div>
                    <div className="space-y-0.5 mt-2">
                      <h4 className="text-[10px] font-black text-slate-800 dark:text-slate-200 leading-tight">
                        {badge.name}
                      </h4>
                      <p className="text-[8px] text-slate-400 font-bold leading-none mt-0.5">+{badge.xpReward} XP</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple Helper Icon
function Trash2Icon(props: React.ComponentProps<typeof Trash2>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={props.className}
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

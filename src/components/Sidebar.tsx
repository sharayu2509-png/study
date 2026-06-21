"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useState } from "react";
import {
  Home,
  LayoutDashboard,
  BookOpen,
  FileText,
  CalendarCheck,
  Clock,
  Trophy,
  LineChart,
  User,
  Users,
  Shield,
  Menu,
  X,
  FileCode,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({ mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useApp();

  const navItems = [
    { name: "Home", href: "/", icon: Home, color: "text-brand-blue" },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, color: "text-brand-green" },
    { name: "Subjects", href: "/subjects", icon: BookOpen, color: "text-brand-purple" },
    { name: "Question Generator", href: "/paper-generator", icon: FileText, color: "text-brand-orange" },
    { name: "Daily Planner", href: "/planner", icon: CalendarCheck, color: "text-pink-500" },
    { name: "Timetable", href: "/timetable", icon: Clock, color: "text-teal-500" },
    { name: "Tests & Quizzes", href: "/quizzes", icon: Trophy, color: "text-brand-yellow" },
    { name: "Progress Tracker", href: "/progress", icon: LineChart, color: "text-indigo-500" },
    { name: "Profile", href: "/profile", icon: User, color: "text-gray-500" },
  ];

  // Additional portals for other roles
  const parentItem = { name: "Parent Dashboard", href: "/parent", icon: Users, color: "text-rose-500" };
  const adminItem = { name: "Teacher Admin", href: "/admin", icon: Shield, color: "text-red-500" };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 p-4">
      {/* Brand logo */}
      <div className="flex items-center gap-3 py-4 mb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-green flex items-center justify-center text-white font-bold text-xl shadow-md shadow-brand-blue/20">
          S
        </div>
        <div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
            Shree Classes
          </span>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase">SSC Platform</p>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-155 group relative ${
                isActive
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white"
                  : "hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400"
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${item.color}`} />
              <span className="text-sm">{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute left-1 w-1.5 h-6 rounded-full bg-brand-blue"
                />
              )}
            </Link>
          );
        })}

        {/* Separator */}
        <div className="h-px bg-slate-100 dark:bg-slate-800 my-4" />

        {/* Dynamic role based dashboard items */}
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 mb-2">Role Portals</p>
        
        {/* Parent Portal */}
        <Link
          href={parentItem.href}
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-155 group ${
            pathname === parentItem.href
              ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white"
              : "hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400"
          }`}
        >
          <parentItem.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${parentItem.color}`} />
          <div className="flex flex-col text-left">
            <span className="text-sm">{parentItem.name}</span>
            <span className="text-[10px] text-slate-400">For Parents</span>
          </div>
        </Link>

        {/* Admin/Teacher Portal */}
        <Link
          href={adminItem.href}
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-155 group ${
            pathname === adminItem.href
              ? "bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-white"
              : "hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400"
          }`}
        >
          <adminItem.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${adminItem.color}`} />
          <div className="flex flex-col text-left">
            <span className="text-sm">{adminItem.name}</span>
            <span className="text-[10px] text-slate-400">Teacher Panel</span>
          </div>
        </Link>
      </nav>

      {/* User profile brief card in sidebar bottom */}
      {user && (
        <div className="mt-auto border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            🎓
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-950 dark:text-white truncate">{user.name}</p>
            <p className="text-[10px] text-slate-400 capitalize font-medium">{user.role}</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 flex-shrink-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-slate-950 z-40"
            />
            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0.15 }}
              className="lg:hidden fixed inset-y-0 left-0 w-64 z-50 shadow-2xl h-full"
            >
              <SidebarContent />
              {/* Close Button on sidebar top-right */}
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-[-45px] p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg hover:scale-105 transition-transform"
              >
                <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import React, { useState } from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import ConfettiShower from "@/components/ConfettiShower";
import { usePathname } from "next/navigation";

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If we are on the landing/home page, render it full width without side chrome
  const isLandingPage = pathname === "/";

  if (isLandingPage) {
    return (
      <div className="flex-1 flex flex-col min-h-screen">
        {children}
        <Chatbot />
        <ConfettiShower />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Sidebar Navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-6xl mx-auto pb-12">{children}</div>
        </main>
      </div>

      {/* Floating Global Overlays */}
      <Chatbot />
      <ConfettiShower />
    </div>
  );
}

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </AppProvider>
  );
}

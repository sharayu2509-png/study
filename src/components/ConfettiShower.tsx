"use client";

import { useEffect } from "react";
import { useApp } from "@/context/AppContext";
import confetti from "canvas-confetti";

export default function ConfettiShower() {
  const { confettiTrigger } = useApp();

  useEffect(() => {
    if (confettiTrigger) {
      // Primary blast
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#58cc02", "#1cb0f6", "#ff9600", "#ffc800", "#8544e7", "#ea2b2b"],
      });

      // Side-burst animation for extra celebration
      const duration = 1.5 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#58cc02", "#ffc800", "#1cb0f6"],
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#8544e7", "#ea2b2b", "#ffa31a"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
    }
  }, [confettiTrigger]);

  return null;
}

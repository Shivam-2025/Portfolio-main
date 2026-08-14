"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface LoadingScreenProps {
  onComplete: () => void;
}

const GREETINGS = [
  { text: "Hello", lang: "English" },
  { text: "Bonjour", lang: "French" },
  { text: "स्वागत", lang: "Hindi" },
  { text: "आपका स्वागत है", lang: "Hindi" },
  { text: "Ciao", lang: "Italian" },
  { text: "你好", lang: "Chinese" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "Hallo", lang: "German" },
  { text: "안녕하세요", lang: "Korean" },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLDivElement>(null);

  const [currentGreetingIndex, setCurrentGreetingIndex] = useState(0);

  useEffect(() => {
    const totalGreetings = GREETINGS.length;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Exit animation
          const exitTl = gsap.timeline({
            onComplete,
          });

          exitTl
            .to([greetingRef.current, counterRef.current, barRef.current?.parentElement], {
              opacity: 0,
              y: -20,
              duration: 0.4,
              ease: "power2.in",
              stagger: 0.05,
            })
            .to(screenRef.current, {
              yPercent: -100,
              duration: 1,
              ease: "expo.inOut",
            });
        },
      });

      // Counter animation & greeting sync
      const counter = { value: 0 };
      tl.to(counter, {
        value: 100,
        duration: 4.5,
        ease: "power2.inOut",
        onUpdate: () => {
          const v = Math.round(counter.value);
          if (counterRef.current) {
            counterRef.current.textContent = String(v);
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${v / 100})`;
          }
          // Progressively switch greeting
          const index = Math.min(
            Math.floor((v / 100) * totalGreetings),
            totalGreetings - 1
          );
          setCurrentGreetingIndex((prev) => (prev !== index ? index : prev));
        },
      });
    });

    return () => ctx.revert();
  }, [onComplete]);

  const currentGreeting = GREETINGS[currentGreetingIndex];

  return (
    <div ref={screenRef} className="loading-screen">
      {/* Center Multilingual Greetings */}
      <div
        ref={greetingRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center z-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-[var(--vibrant-orange)] animate-pulse" />
          <span
            className="text-xs uppercase tracking-[0.3em] font-mono text-[var(--ash)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {currentGreeting.lang}
          </span>
        </div>

        <h1
          key={currentGreetingIndex}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[var(--white)] animate-fade-in drop-shadow-2xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {currentGreeting.text}
        </h1>
      </div>

      {/* Bottom Right Corner Counter */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20 flex items-baseline gap-1 font-mono select-none">
        <span
          ref={counterRef}
          className="text-5xl md:text-7xl font-extrabold text-[var(--white)] tracking-tighter"
          style={{ fontFamily: "var(--font-display)" }}
        >
          0
        </span>
        <span
          className="text-xl md:text-3xl font-bold text-[var(--vibrant-orange)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          %
        </span>
      </div>

      {/* Bottom Progress Bar Track */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--iron)]/40 z-20 overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-[var(--ember)] via-[var(--ember-bright)] to-[var(--vibrant-orange)] transition-transform duration-75"
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
        />
      </div>
    </div>
  );
}


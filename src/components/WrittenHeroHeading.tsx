"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface WrittenHeroHeadingProps {
  badgeText: string;
  primaryText: string;
  accentText: string;
  description: string;
}

export function WrittenHeroHeading({
  badgeText,
  primaryText,
  accentText,
  description,
}: WrittenHeroHeadingProps) {
  const prefersReduced = useReducedMotion();
  const fullText = `${primaryText} ${accentText}`;
  const [charCount, setCharCount] = useState(
    prefersReduced ? fullText.length : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      setCharCount(fullText.length);
      return;
    }

    setCharCount(0);
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setCharCount(current);
      if (current >= fullText.length) {
        clearInterval(interval);
      }
    }, 34);

    return () => clearInterval(interval);
  }, [fullText, prefersReduced]);

  const splitIndex = primaryText.length + 1;
  const typedPrimary = fullText.slice(0, Math.min(charCount, primaryText.length));
  const typedAccent =
    charCount > splitIndex ? fullText.slice(splitIndex, charCount) : "";
  const isTypingFinished = charCount >= fullText.length;

  return (
    <div className="mx-auto max-w-4xl text-center flex flex-col items-center space-y-6">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-sm"
      >
        <span className="h-2 w-2 rounded-full bg-[#818CF8]" />
        <span>{badgeText}</span>
      </motion.div>

      <h1
        aria-label={fullText}
        className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.12] min-h-[2.4em] sm:min-h-[2.3em]"
      >
        <span className="text-white">{typedPrimary}</span>
        {charCount >= primaryText.length && <br className="hidden sm:block" />}
        {charCount >= primaryText.length && <span className="sm:hidden"> </span>}
        <span className="text-[#818CF8]">{typedAccent}</span>
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            animate={{ opacity: isTypingFinished ? [1, 0, 1] : 1 }}
            transition={
              isTypingFinished
                ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0 }
            }
            className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-full bg-[#818CF8]"
          />
        )}
      </h1>

      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-300"
      >
        {description}
      </motion.p>
    </div>
  );
}

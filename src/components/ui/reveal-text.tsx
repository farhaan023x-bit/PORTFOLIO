"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

/**
 * Splits text by word into overflow-hidden masks and animates each word
 * upward on initial view using only transform and opacity.
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: RevealTextProps) {
  const prefersReduced = useSafeReducedMotion();

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              ease: EDITORIAL_EASE,
              delay: delay + index * 0.025,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

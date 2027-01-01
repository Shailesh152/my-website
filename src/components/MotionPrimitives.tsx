"use client";

import React, { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { DURATION, EASE_BRAND, REVEAL_VIEWPORT, STAGGER } from "@/lib/motion";

// Reduced motion is handled by MotionConfig and the [data-reveal] rule in globals.css.
// Rendering different markup for it here would break hydration and leave content hidden.

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Horizontal start offset in px. Uses a vertical rise when omitted. */
  x?: number;
}

export function FadeIn({ children, className, delay = 0, x }: FadeInProps) {
  return (
    <motion.div
      data-reveal
      initial={x === undefined ? { opacity: 0, y: 16 } : { opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: DURATION.reveal, delay, ease: EASE_BRAND }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.reveal, ease: EASE_BRAND } },
};

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ol";
}

export function Stagger({ children, className, as = "div" }: StaggerProps) {
  const Component = motion[as];
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      transition={{ staggerChildren: STAGGER }}
      className={className}
    >
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Component = motion[as];
  return (
    <Component data-reveal variants={itemVariants} className={className}>
      {children}
    </Component>
  );
}

/** Counts up to the number inside a label such as "₹ 18.4L". Screen readers get the final text. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(/[\d.]+/);
    if (!node || !inView || reduced || !match) return;
    const decimals = match[0].split(".")[1]?.length ?? 0;
    const controls = animate(0, Number(match[0]), {
      duration: DURATION.counter,
      ease: EASE_BRAND,
      onUpdate: (latest) => {
        node.textContent = value.replace(match[0], latest.toFixed(decimals));
      },
    });
    return () => {
      controls.stop();
      node.textContent = value;
    };
  }, [inView, reduced, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
    </>
  );
}

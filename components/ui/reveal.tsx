"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

const revealFrom = {
  up: { opacity: 0, y: 24, scale: 0.98 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
  pop: { opacity: 0, y: 18, scale: 0.92 },
  tilt: { opacity: 0, y: 18, rotate: -3, scale: 0.96 },
} as const;

const revealTo = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
};

export type RevealVariant = keyof typeof revealFrom;

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  duration = 0.38,
  amount = 0.25,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  duration?: number;
  amount?: number;
  once?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={revealFrom[variant]}
      whileInView={revealTo}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function Float({
  children,
  className,
  delay = 0,
  duration = 4.8,
  amplitude = 8,
  rotate = 2,
}: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  amplitude?: number;
  rotate?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [0, -amplitude, 0, amplitude * 0.35, 0],
        rotate: [0, rotate, 0, -rotate, 0],
      }}
      className={cn(className)}
      transition={{
        delay,
        duration,
        ease: "easeInOut",
        repeat: Number.POSITIVE_INFINITY,
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealList({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.05,
  amount = 0.2,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  amount?: number;
  once?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <ul className={className}>{children}</ul>;
  }

  return (
    <motion.ul
      className={cn(className)}
      initial="hidden"
      transition={{ ease: easeOut }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren,
            staggerChildren: stagger,
          },
        },
      }}
      viewport={{ once, amount }}
      whileInView="visible"
    >
      {children}
    </motion.ul>
  );
}

export function RevealListItem({
  children,
  className,
  variant = "left",
  duration = 0.3,
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <li className={className}>{children}</li>;
  }

  return (
    <motion.li
      className={cn(className)}
      transition={{ duration, ease: easeOut }}
      variants={{
        hidden: revealFrom[variant],
        visible: revealTo,
      }}
    >
      {children}
    </motion.li>
  );
}

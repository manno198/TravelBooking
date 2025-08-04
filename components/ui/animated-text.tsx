"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedTextProps {
  text: string
  className?: string
  variant?: "gradient" | "neon" | "glitch"
  delay?: number
}

export function AnimatedText({ text, className, variant = "gradient", delay = 0 }: AnimatedTextProps) {
  const words = text.split(" ")

  const variants = {
    gradient: "bg-gradient-to-r from-white via-[#98fc03] to-white bg-clip-text text-transparent",
    neon: "text-[#98fc03] drop-shadow-[0_0_10px_#98fc03]",
    glitch: "text-white relative",
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn("font-bold", variants[variant], className)}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={wordVariants} className="inline-block mr-2">
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md" | "lg"
  glowing?: boolean
}

export function NeonButton({
  children,
  className,
  variant = "primary",
  size = "md",
  glowing = false,
  ...props
}: NeonButtonProps) {
  const baseClasses = "relative font-bold transition-all duration-300 border-2 overflow-hidden group"

  const variants = {
    primary: "bg-[#98fc03] text-black border-[#98fc03] hover:bg-transparent hover:text-[#98fc03]",
    secondary: "bg-transparent text-[#98fc03] border-[#98fc03] hover:bg-[#98fc03] hover:text-black",
    ghost: "bg-transparent text-white border-white/20 hover:border-[#98fc03] hover:text-[#98fc03]",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  const glowClasses = glowing ? "shadow-[0_0_20px_#98fc03] animate-pulse" : ""

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseClasses, variants[variant], sizes[size], glowClasses, className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#98fc03]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
    </motion.button>
  )
}

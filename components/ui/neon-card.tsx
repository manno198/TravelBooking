"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NeonCardProps {
  children: React.ReactNode
  className?: string
  glowing?: boolean
  hoverable?: boolean
}

export function NeonCard({ children, className, glowing = false, hoverable = true }: NeonCardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -5, scale: 1.02 } : {}}
      className={cn(
        "relative bg-black/50 backdrop-blur-sm border border-white/10 rounded-xl p-6",
        "transition-all duration-300",
        hoverable && "hover:border-[#98fc03]/50 hover:shadow-[0_0_30px_rgba(152,252,3,0.3)]",
        glowing && "border-[#98fc03]/50 shadow-[0_0_30px_rgba(152,252,3,0.3)]",
        className,
      )}
    >
      {children}
      <div className="absolute inset-0 bg-gradient-to-br from-[#98fc03]/5 to-transparent rounded-xl pointer-events-none" />
    </motion.div>
  )
}

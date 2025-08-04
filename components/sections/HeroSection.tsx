"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play, Zap, Shield, Clock } from "lucide-react"
import { NeonButton } from "@/components/ui/neon-button"
import { NeonCard } from "@/components/ui/neon-card"
import { AnimatedText } from "@/components/ui/animated-text"
import Link from "next/link"

export function HeroSection() {
  const features = [
    { icon: Zap, text: "Instant Booking" },
    { icon: Shield, text: "Secure Payments" },
    { icon: Clock, text: "24/7 Support" },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <NeonCard className="p-12 mb-8" glowing>
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <AnimatedText
                  text="Revolutionary Transport"
                  className="text-4xl md:text-6xl lg:text-7xl mb-4"
                  variant="gradient"
                />
                <AnimatedText
                  text="Booking Platform"
                  className="text-4xl md:text-6xl lg:text-7xl mb-8"
                  variant="neon"
                  delay={0.5}
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed"
              >
                Experience the future of transportation with real-time analytics, seamless booking, and AI-powered route
                optimization.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link href="/booking">
                  <NeonButton size="lg" glowing className="group">
                    Start Booking
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </NeonButton>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2 text-white/80 hover:text-[#98fc03] transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center hover:border-[#98fc03] transition-colors">
                    <Play size={20} />
                  </div>
                  <span>Watch Demo</span>
                </motion.button>
              </motion.div>
            </NeonCard>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.2 }}
              >
                <NeonCard className="text-center p-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-[#98fc03] to-green-400 rounded-full flex items-center justify-center"
                  >
                    <feature.icon size={24} className="text-black" />
                  </motion.div>
                  <h3 className="text-white font-semibold text-lg mb-2">{feature.text}</h3>
                  <p className="text-white/60 text-sm">Experience premium service with cutting-edge technology</p>
                </NeonCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: "10K+", label: "Happy Users" },
              { number: "50+", label: "Cities" },
              { number: "99.9%", label: "Uptime" },
              { number: "24/7", label: "Support" },
            ].map((stat, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }} className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-[#98fc03]">{stat.number}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#98fc03] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  )
}

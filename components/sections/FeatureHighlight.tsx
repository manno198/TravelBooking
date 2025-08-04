"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Shield,
  BarChart3,
  MapPin,
  Clock,
  CreditCard,
  Smartphone,
  Users,
  Star,
  Headphones,
  Globe,
  Award,
} from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { AnimatedText } from "@/components/ui/animated-text"

export function FeatureHighlight() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Book rides in seconds with our optimized booking system",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "End-to-end encryption and verified drivers for your safety",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Track expenses, routes, and optimize your travel patterns",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: MapPin,
      title: "Real-time Tracking",
      description: "Live GPS tracking for all your rides and deliveries",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock service whenever you need it",
      color: "from-purple-500 to-violet-500",
    },
    {
      icon: CreditCard,
      title: "Flexible Payments",
      description: "Multiple payment options including digital wallets",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Optimized mobile experience with offline capabilities",
      color: "from-teal-500 to-green-500",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Connect with other riders and share experiences",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "High-quality vehicles and professional service",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "Dedicated customer support team ready to help",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Available in 50+ cities worldwide and expanding",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for innovation and customer satisfaction",
      color: "from-amber-500 to-orange-500",
    },
  ]

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <AnimatedText text="Why Choose TransportX" className="text-4xl md:text-5xl mb-4" variant="gradient" />
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Experience the future of transportation with cutting-edge features designed for modern travelers
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <NeonCard className="h-full text-center p-6 group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}
                >
                  <feature.icon size={24} className="text-white" />
                </motion.div>

                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#98fc03] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>

                {/* Hover Effect */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className="h-0.5 bg-gradient-to-r from-[#98fc03] to-green-400 mt-4 origin-left"
                />
              </NeonCard>
            </motion.div>
          ))}
        </div>

        {/* Feature Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side - Feature List */}
          <div className="space-y-8">
            <div>
              <AnimatedText text="Advanced Technology" className="text-3xl md:text-4xl mb-4" variant="neon" />
              <p className="text-white/80 text-lg leading-relaxed">
                Our platform leverages cutting-edge technology to provide seamless transportation experiences with
                real-time updates and intelligent routing.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "AI-Powered Routing",
                  description: "Smart algorithms optimize routes for time and cost efficiency",
                },
                {
                  title: "Predictive Analytics",
                  description: "Forecast demand and pricing for better planning",
                },
                {
                  title: "Real-time Updates",
                  description: "Live notifications and status updates throughout your journey",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-2 h-2 bg-[#98fc03] rounded-full mt-3 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-white/60 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <NeonCard className="p-8" glowing>
              <div className="text-center">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    scale: { duration: 2, repeat: Number.POSITIVE_INFINITY },
                  }}
                  className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-[#98fc03] to-green-400 rounded-full flex items-center justify-center"
                >
                  <Zap size={48} className="text-black" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4">99.9% Uptime</h3>

                <p className="text-white/70 mb-6">
                  Reliable service you can count on, backed by robust infrastructure and 24/7 monitoring.
                </p>

                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { label: "Cities", value: "50+" },
                    { label: "Users", value: "100K+" },
                    { label: "Rides", value: "1M+" },
                  ].map((stat, index) => (
                    <div key={index}>
                      <div className="text-2xl font-bold text-[#98fc03]">{stat.value}</div>
                      <div className="text-white/60 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </NeonCard>

            {/* Floating Elements */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 bg-[#98fc03] rounded-full opacity-60"
                style={{
                  left: `${20 + i * 20}%`,
                  top: `${10 + i * 15}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

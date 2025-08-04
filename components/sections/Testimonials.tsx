"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { AnimatedText } from "@/components/ui/animated-text"

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Business Executive",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "TransportX has revolutionized my daily commute. The real-time tracking and seamless booking experience make it my go-to transportation solution.",
      location: "New York, NY",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Software Developer",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "The analytics dashboard is incredible! I can track all my trips, expenses, and even optimize my routes. Perfect for tech-savvy users.",
      location: "San Francisco, CA",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Manager",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "Outstanding service quality and the neon UI design is absolutely stunning. The 3D animations make the whole experience feel futuristic.",
      location: "Austin, TX",
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Entrepreneur",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "The premium service is worth every penny. Professional drivers, luxury vehicles, and the app's attention to detail is remarkable.",
      location: "Miami, FL",
    },
    {
      id: 5,
      name: "Lisa Park",
      role: "Designer",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "As a designer, I appreciate the beautiful interface and smooth animations. The user experience is absolutely top-notch.",
      location: "Los Angeles, CA",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <AnimatedText text="What Our Users Say" className="text-4xl md:text-5xl mb-4" variant="gradient" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust TransportX for their daily transportation needs
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Main Testimonial Display */}
          <div className="relative h-96 mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <NeonCard className="h-full flex flex-col justify-center p-8 md:p-12" glowing>
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Avatar and Info */}
                    <div className="flex-shrink-0 text-center md:text-left">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].name}
                        className="w-20 h-20 rounded-full mx-auto md:mx-0 mb-4 border-2 border-[#98fc03]"
                      />
                      <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                      <p className="text-[#98fc03] text-sm mb-2">{testimonials[currentIndex].role}</p>
                      <p className="text-white/60 text-xs">{testimonials[currentIndex].location}</p>
                    </div>

                    {/* Testimonial Content */}
                    <div className="flex-1">
                      <Quote size={32} className="text-[#98fc03] mb-4 mx-auto md:mx-0" />
                      <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 text-center md:text-left">
                        "{testimonials[currentIndex].text}"
                      </p>

                      {/* Rating */}
                      <div className="flex justify-center md:justify-start space-x-1">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <Star size={20} className="text-[#98fc03] fill-current" />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </NeonCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:border-[#98fc03] hover:text-[#98fc03] transition-colors"
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-[#98fc03]" : "bg-white/30"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:border-[#98fc03] hover:text-[#98fc03] transition-colors"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>

          {/* Thumbnail Preview */}
          <div className="mt-8 flex justify-center space-x-4 overflow-x-auto pb-4">
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={testimonial.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => setCurrentIndex(index)}
                className={`flex-shrink-0 p-3 rounded-lg border-2 transition-all ${
                  index === currentIndex
                    ? "border-[#98fc03] bg-[#98fc03]/10"
                    : "border-white/20 hover:border-[#98fc03]/50"
                }`}
              >
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {[
            { number: "4.9/5", label: "Average Rating" },
            { number: "50K+", label: "Reviews" },
            { number: "99%", label: "Satisfaction" },
            { number: "24/7", label: "Support" },
          ].map((stat, index) => (
            <motion.div key={index} whileHover={{ scale: 1.05 }} className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-[#98fc03]">{stat.number}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 border border-[#98fc03]/10 rounded-full"
            style={{
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 2,
            }}
          />
        ))}
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { Car, Bus, Users, Package, Crown, Bike } from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { NeonButton } from "@/components/ui/neon-button"
import { AnimatedText } from "@/components/ui/animated-text"

export function ServiceCards() {
  const services = [
    {
      icon: Car,
      title: "Private Car",
      description: "Comfortable private rides for personal transportation",
      price: "From $5.00",
      features: ["Air Conditioning", "Professional Driver", "Real-time Tracking"],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Bus,
      title: "Bus Service",
      description: "Affordable shared transportation for daily commutes",
      price: "From $2.00",
      features: ["Eco-friendly", "Multiple Stops", "Budget-friendly"],
      color: "from-green-500 to-green-600",
    },
    {
      icon: Users,
      title: "Shared Ride",
      description: "Split costs with other passengers going your way",
      price: "From $3.00",
      features: ["Cost Sharing", "Social Travel", "Verified Riders"],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Package,
      title: "Delivery",
      description: "Fast and secure package delivery service",
      price: "From $4.00",
      features: ["Same-day Delivery", "Package Tracking", "Secure Handling"],
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Crown,
      title: "Premium",
      description: "Luxury vehicles for special occasions",
      price: "From $10.00",
      features: ["Luxury Vehicles", "VIP Service", "Premium Amenities"],
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Bike,
      title: "Motorcycle",
      description: "Quick rides through traffic on two wheels",
      price: "From $3.00",
      features: ["Fast Transit", "Traffic Bypass", "Helmet Provided"],
      color: "from-red-500 to-red-600",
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
          <AnimatedText text="Choose Your Ride" className="text-4xl md:text-5xl mb-4" variant="gradient" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Select from our diverse range of transportation options tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <NeonCard className="h-full flex flex-col">
                <div className="flex items-center mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mr-4`}
                  >
                    <service.icon size={24} className="text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                    <p className="text-[#98fc03] font-semibold">{service.price}</p>
                  </div>
                </div>

                <p className="text-white/70 mb-6 flex-grow">{service.description}</p>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                      className="flex items-center text-white/60 text-sm"
                    >
                      <div className="w-2 h-2 bg-[#98fc03] rounded-full mr-3" />
                      {feature}
                    </motion.div>
                  ))}
                </div>

                <NeonButton variant="secondary" className="w-full">
                  Select Service
                </NeonButton>
              </NeonCard>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <NeonCard className="p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
            <p className="text-white/70 mb-6">
              Join thousands of satisfied customers and experience the future of transportation
            </p>
            <NeonButton size="lg" glowing>
              Book Your First Ride
            </NeonButton>
          </NeonCard>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Calendar, Clock, Users, CreditCard } from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { NeonButton } from "@/components/ui/neon-button"
import { AnimatedText } from "@/components/ui/animated-text"
import { useTransportTypes } from "@/hooks/useTransportTypes"
import { useBookings } from "@/hooks/useBookings"
import { useAuth } from "@/contexts/AuthContext"

export function BookingForm() {
  const { user } = useAuth()
  const { transportTypes } = useTransportTypes()
  const { createBooking } = useBookings()

  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    transportType: "",
    passengers: 1,
  })

  const [estimatedPrice, setEstimatedPrice] = useState(0)
  const [loading, setLoading] = useState(false)

  const calculatePrice = (transportTypeId: string) => {
    const transport = transportTypes.find((t) => t.id === transportTypeId)
    if (!transport) return 0

    // Simple distance calculation (in real app, use Google Maps API)
    const estimatedDistance = Math.random() * 20 + 5 // 5-25 km
    return transport.base_price + transport.price_per_km * estimatedDistance
  }

  const handleTransportTypeChange = (typeId: string) => {
    setFormData((prev) => ({ ...prev, transportType: typeId }))
    setEstimatedPrice(calculatePrice(typeId))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)
    try {
      const bookingData = {
        transport_type_id: formData.transportType,
        pickup_location: formData.pickup,
        dropoff_location: formData.dropoff,
        estimated_price: estimatedPrice,
        booking_time: new Date(`${formData.date}T${formData.time}`).toISOString(),
        distance_km: Math.random() * 20 + 5,
      }

      const { error } = await createBooking(bookingData)
      if (!error) {
        // Reset form
        setFormData({
          pickup: "",
          dropoff: "",
          date: "",
          time: "",
          transportType: "",
          passengers: 1,
        })
        setEstimatedPrice(0)
        alert("Booking created successfully!")
      }
    } catch (error) {
      console.error("Booking error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <AnimatedText text="Book Your Ride" className="text-4xl md:text-5xl mb-4" variant="gradient" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Quick and easy booking process with real-time price calculation
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <NeonCard className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Location Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="text-white font-medium flex items-center">
                    <MapPin size={16} className="mr-2 text-[#98fc03]" />
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    value={formData.pickup}
                    onChange={(e) => setFormData((prev) => ({ ...prev, pickup: e.target.value }))}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-[#98fc03] focus:outline-none transition-colors"
                    placeholder="Enter pickup location"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="text-white font-medium flex items-center">
                    <MapPin size={16} className="mr-2 text-[#98fc03]" />
                    Drop-off Location
                  </label>
                  <input
                    type="text"
                    value={formData.dropoff}
                    onChange={(e) => setFormData((prev) => ({ ...prev, dropoff: e.target.value }))}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:border-[#98fc03] focus:outline-none transition-colors"
                    placeholder="Enter drop-off location"
                    required
                  />
                </motion.div>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <label className="text-white font-medium flex items-center">
                    <Calendar size={16} className="mr-2 text-[#98fc03]" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#98fc03] focus:outline-none transition-colors"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <label className="text-white font-medium flex items-center">
                    <Clock size={16} className="mr-2 text-[#98fc03]" />
                    Time
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#98fc03] focus:outline-none transition-colors"
                    required
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <label className="text-white font-medium flex items-center">
                    <Users size={16} className="mr-2 text-[#98fc03]" />
                    Passengers
                  </label>
                  <select
                    value={formData.passengers}
                    onChange={(e) => setFormData((prev) => ({ ...prev, passengers: Number.parseInt(e.target.value) }))}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-[#98fc03] focus:outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} Passenger{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </motion.div>
              </div>

              {/* Transport Type Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <label className="text-white font-medium">Select Transport Type</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {transportTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTransportTypeChange(type.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.transportType === type.id
                          ? "border-[#98fc03] bg-[#98fc03]/10"
                          : "border-white/20 hover:border-[#98fc03]/50"
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{type.icon}</div>
                        <div className="text-white font-medium">{type.name}</div>
                        <div className="text-[#98fc03] text-sm">${type.base_price}+</div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Price Display */}
              {estimatedPrice > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-[#98fc03]/20 to-green-400/20 rounded-lg p-6 border border-[#98fc03]/30"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CreditCard size={20} className="text-[#98fc03] mr-2" />
                      <span className="text-white font-medium">Estimated Price</span>
                    </div>
                    <div className="text-2xl font-bold text-[#98fc03]">${estimatedPrice.toFixed(2)}</div>
                  </div>
                  <p className="text-white/60 text-sm mt-2">
                    Final price may vary based on actual distance and traffic conditions
                  </p>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="pt-4"
              >
                <NeonButton
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={loading || !user}
                  glowing={estimatedPrice > 0}
                >
                  {loading ? "Processing..." : user ? "Book Now" : "Sign In to Book"}
                </NeonButton>
              </motion.div>
            </form>
          </NeonCard>
        </div>
      </div>
    </section>
  )
}

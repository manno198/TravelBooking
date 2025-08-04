"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, MapPin, CreditCard, TrendingUp, Star, Download } from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { NeonButton } from "@/components/ui/neon-button"
import { AnimatedText } from "@/components/ui/animated-text"
import { useAuth } from "@/contexts/AuthContext"
import { useBookings } from "@/hooks/useBookings"
import { AnalyticsPanel } from "./AnalyticsPanel"

export function UserDashboard() {
  const { profile } = useAuth()
  const { bookings, loading } = useBookings()
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const stats = {
    totalRides: bookings.length,
    totalSpent: bookings.reduce((sum, booking) => sum + (booking.actual_price || booking.estimated_price), 0),
    avgRating:
      bookings.filter((b) => b.rating).reduce((sum, b) => sum + b.rating, 0) /
        bookings.filter((b) => b.rating).length || 0,
    savedAmount: 150.5, // Mock savings data
  }

  const filteredBookings = bookings.filter((booking) => {
    if (selectedStatus !== "all" && booking.status !== selectedStatus) return false

    const bookingDate = new Date(booking.created_at)
    const now = new Date()

    switch (selectedPeriod) {
      case "week":
        return bookingDate >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      case "month":
        return bookingDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      case "year":
        return bookingDate >= new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)
      default:
        return true
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-400"
      case "in_progress":
        return "text-[#98fc03]"
      case "pending":
        return "text-yellow-400"
      case "cancelled":
        return "text-red-400"
      default:
        return "text-white/60"
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-400/20 border-green-400/30"
      case "in_progress":
        return "bg-[#98fc03]/20 border-[#98fc03]/30"
      case "pending":
        return "bg-yellow-400/20 border-yellow-400/30"
      case "cancelled":
        return "bg-red-400/20 border-red-400/30"
      default:
        return "bg-white/10 border-white/20"
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <AnimatedText
            text={`Welcome back, ${profile?.full_name || "User"}!`}
            className="text-3xl md:text-4xl mb-2"
            variant="gradient"
          />
          <p className="text-white/70">Here's your transportation overview</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: MapPin,
              label: "Total Rides",
              value: stats.totalRides.toString(),
              color: "from-blue-500 to-cyan-500",
            },
            {
              icon: CreditCard,
              label: "Total Spent",
              value: `$${stats.totalSpent.toFixed(2)}`,
              color: "from-green-500 to-emerald-500",
            },
            {
              icon: Star,
              label: "Avg Rating",
              value: stats.avgRating ? stats.avgRating.toFixed(1) : "N/A",
              color: "from-yellow-500 to-orange-500",
            },
            {
              icon: TrendingUp,
              label: "Wallet Balance",
              value: `$${profile?.wallet_balance || 0}`,
              color: "from-purple-500 to-pink-500",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <NeonCard className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                  >
                    <stat.icon size={20} className="text-white" />
                  </div>
                </div>
              </NeonCard>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <NeonCard className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                  <h2 className="text-xl font-bold text-white mb-4 sm:mb-0">Recent Bookings</h2>

                  <div className="flex flex-wrap gap-2">
                    <select
                      value={selectedPeriod}
                      onChange={(e) => setSelectedPeriod(e.target.value)}
                      className="bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-[#98fc03] focus:outline-none"
                    >
                      <option value="week">Last Week</option>
                      <option value="month">Last Month</option>
                      <option value="year">Last Year</option>
                      <option value="all">All Time</option>
                    </select>

                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:border-[#98fc03] focus:outline-none"
                    >
                      <option value="all">All Status</option>
                      <option value="completed">Completed</option>
                      <option value="in_progress">In Progress</option>
                      <option value="pending">Pending</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {loading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin w-8 h-8 border-2 border-[#98fc03] border-t-transparent rounded-full mx-auto"></div>
                      <p className="text-white/60 mt-2">Loading bookings...</p>
                    </div>
                  ) : filteredBookings.length === 0 ? (
                    <div className="text-center py-8">
                      <MapPin size={48} className="text-white/30 mx-auto mb-4" />
                      <p className="text-white/60">No bookings found</p>
                    </div>
                  ) : (
                    filteredBookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-[#98fc03]/30 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-[#98fc03] to-green-400 rounded-lg flex items-center justify-center">
                              <span className="text-black font-bold text-sm">
                                {booking.transport_types?.name?.charAt(0) || "T"}
                              </span>
                            </div>
                            <div>
                              <p className="text-white font-medium">{booking.transport_types?.name}</p>
                              <p className="text-white/60 text-sm">
                                {new Date(booking.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-white font-bold">
                              ${(booking.actual_price || booking.estimated_price).toFixed(2)}
                            </p>
                            <span
                              className={`text-xs px-2 py-1 rounded-full border ${getStatusBg(booking.status)} ${getStatusColor(booking.status)}`}
                            >
                              {booking.status.replace("_", " ").toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center text-white/60 text-sm">
                          <MapPin size={14} className="mr-1" />
                          <span className="truncate">{booking.pickup_location}</span>
                          <span className="mx-2">→</span>
                          <span className="truncate">{booking.dropoff_location}</span>
                        </div>

                        {booking.rating && (
                          <div className="flex items-center mt-2">
                            <div className="flex space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={12}
                                  className={i < booking.rating ? "text-[#98fc03] fill-current" : "text-white/30"}
                                />
                              ))}
                            </div>
                            <span className="text-white/60 text-xs ml-2">({booking.rating}/5)</span>
                          </div>
                        )}
                      </motion.div>
                    ))
                  )}
                </div>
              </NeonCard>
            </motion.div>
          </div>

          {/* Quick Actions & Analytics */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <NeonCard className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <NeonButton variant="secondary" className="w-full justify-start">
                    <Calendar className="mr-2" size={16} />
                    Book New Ride
                  </NeonButton>
                  <NeonButton variant="ghost" className="w-full justify-start">
                    <CreditCard className="mr-2" size={16} />
                    Add Funds
                  </NeonButton>
                  <NeonButton variant="ghost" className="w-full justify-start">
                    <Download className="mr-2" size={16} />
                    Export Data
                  </NeonButton>
                </div>
              </NeonCard>
            </motion.div>

            {/* Mini Analytics */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <AnalyticsPanel data={bookings} compact />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

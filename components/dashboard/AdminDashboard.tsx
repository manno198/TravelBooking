"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Users, TrendingUp, MapPin, DollarSign, Activity, BarChart3 } from "lucide-react"
import { NeonCard } from "@/components/ui/neon-card"
import { AnimatedText } from "@/components/ui/animated-text"
import { AnalyticsPanel } from "./AnalyticsPanel"
import { supabase } from "@/lib/supabase"

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeRides: 0,
    growthRate: 0,
    avgRating: 0,
  })
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    try {
      // Check if Supabase is configured
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        // Use mock data for demo
        const mockBookings = [
          {
            id: "1",
            user_id: "user1",
            transport_type_id: "1",
            pickup_location: "Downtown Plaza",
            dropoff_location: "Airport Terminal 1",
            estimated_price: 25.5,
            actual_price: 24.75,
            status: "completed",
            created_at: new Date(Date.now() - 86400000).toISOString(),
            rating: 5,
            transport_types: { name: "Car", icon: "car" },
            profiles: { full_name: "John Doe", email: "john@example.com" },
          },
          {
            id: "2",
            user_id: "user2",
            transport_type_id: "2",
            pickup_location: "Central Station",
            dropoff_location: "Business District",
            estimated_price: 15.0,
            actual_price: 15.0,
            status: "in_progress",
            created_at: new Date().toISOString(),
            rating: null,
            transport_types: { name: "Bus", icon: "bus" },
            profiles: { full_name: "Jane Smith", email: "jane@example.com" },
          },
        ]

        setBookings(mockBookings)

        const totalRevenue = mockBookings.reduce(
          (sum, booking) => sum + (booking.actual_price || booking.estimated_price),
          0,
        )

        const activeRides = mockBookings.filter((b) => b.status === "in_progress" || b.status === "confirmed").length

        setStats({
          totalUsers: 1250,
          totalBookings: mockBookings.length,
          totalRevenue,
          activeRides,
          growthRate: 12.5,
          avgRating: 4.8,
        })

        setLoading(false)
        return
      }

      // Fetch all bookings for admin view
      const { data: bookingsData } = await supabase
        .from("bookings")
        .select(`
          *,
          transport_types (name, icon),
          profiles (full_name, email)
        `)
        .order("created_at", { ascending: false })

      // Fetch user count
      const { count: userCount } = await supabase.from("profiles").select("*", { count: "exact", head: true })

      if (bookingsData) {
        setBookings(bookingsData)

        const totalRevenue = bookingsData.reduce(
          (sum, booking) => sum + (booking.actual_price || booking.estimated_price),
          0,
        )

        const activeRides = bookingsData.filter((b) => b.status === "in_progress" || b.status === "confirmed").length

        const completedBookings = bookingsData.filter((b) => b.rating)
        const avgRating =
          completedBookings.length > 0
            ? completedBookings.reduce((sum, b) => sum + b.rating, 0) / completedBookings.length
            : 0

        setStats({
          totalUsers: userCount || 0,
          totalBookings: bookingsData.length,
          totalRevenue,
          activeRides,
          growthRate: 12.5, // Mock growth rate
          avgRating,
        })
      }
    } catch (error) {
      console.error("Error fetching admin data:", error)
    } finally {
      setLoading(false)
    }
  }

  const recentBookings = bookings.slice(0, 10)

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

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-2 border-[#98fc03] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white/60">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <AnimatedText text="Admin Dashboard" className="text-3xl md:text-4xl mb-2" variant="gradient" />
          <p className="text-white/70">Monitor and manage your transportation platform</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {[
            {
              icon: Users,
              label: "Total Users",
              value: stats.totalUsers.toLocaleString(),
              change: "+12%",
              color: "from-blue-500 to-cyan-500",
            },
            {
              icon: MapPin,
              label: "Total Bookings",
              value: stats.totalBookings.toLocaleString(),
              change: "+8%",
              color: "from-green-500 to-emerald-500",
            },
            {
              icon: DollarSign,
              label: "Revenue",
              value: `$${stats.totalRevenue.toFixed(0)}`,
              change: "+15%",
              color: "from-yellow-500 to-orange-500",
            },
            {
              icon: Activity,
              label: "Active Rides",
              value: stats.activeRides.toString(),
              change: "Live",
              color: "from-red-500 to-pink-500",
            },
            {
              icon: TrendingUp,
              label: "Growth Rate",
              value: `${stats.growthRate}%`,
              change: "+2.1%",
              color: "from-purple-500 to-violet-500",
            },
            {
              icon: BarChart3,
              label: "Avg Rating",
              value: stats.avgRating.toFixed(1),
              change: "+0.2",
              color: "from-indigo-500 to-blue-500",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <NeonCard className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                  >
                    <stat.icon size={16} className="text-white" />
                  </div>
                  <span className="text-[#98fc03] text-xs font-medium">{stat.change}</span>
                </div>
                <p className="text-white/60 text-xs mb-1">{stat.label}</p>
                <p className="text-xl font-bold text-white">{stat.value}</p>
              </NeonCard>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Analytics Panel */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <AnalyticsPanel data={bookings} isAdmin />
            </motion.div>
          </div>

          {/* Recent Activity */}
          <div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <NeonCard className="p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <Activity className="mr-2" size={20} />
                  Recent Bookings
                </h3>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {recentBookings.map((booking, index) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white/5 rounded-lg p-3 border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-[#98fc03] to-green-400 rounded-lg flex items-center justify-center">
                            <span className="text-black font-bold text-xs">
                              {booking.transport_types?.name?.charAt(0) || "T"}
                            </span>
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium">{booking.profiles?.full_name || "User"}</p>
                            <p className="text-white/60 text-xs">{new Date(booking.created_at).toLocaleTimeString()}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-white text-sm font-bold">
                            ${(booking.actual_price || booking.estimated_price).toFixed(2)}
                          </p>
                          <span className={`text-xs ${getStatusColor(booking.status)}`}>
                            {booking.status.replace("_", " ")}
                          </span>
                        </div>
                      </div>

                      <div className="text-white/60 text-xs">
                        <span className="truncate block">
                          {booking.pickup_location} → {booking.dropoff_location}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </NeonCard>
            </motion.div>
          </div>
        </div>

        {/* Additional Admin Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {[
            { title: "User Management", icon: Users, description: "Manage user accounts and permissions" },
            { title: "Fleet Management", icon: MapPin, description: "Monitor and manage vehicle fleet" },
            { title: "Financial Reports", icon: DollarSign, description: "Generate detailed financial reports" },
            { title: "System Analytics", icon: BarChart3, description: "View comprehensive system analytics" },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <NeonCard className="p-6 text-center cursor-pointer group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-[#98fc03] to-green-400 rounded-lg flex items-center justify-center"
                >
                  <feature.icon size={20} className="text-black" />
                </motion.div>
                <h4 className="text-white font-semibold mb-2 group-hover:text-[#98fc03] transition-colors">
                  {feature.title}
                </h4>
                <p className="text-white/60 text-sm">{feature.description}</p>
              </NeonCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

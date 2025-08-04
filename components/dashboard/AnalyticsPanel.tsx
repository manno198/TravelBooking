"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { NeonCard } from "@/components/ui/neon-card"
import { AnimatedText } from "@/components/ui/animated-text"

interface AnalyticsPanelProps {
  data: any[]
  isAdmin?: boolean
  compact?: boolean
}

export function AnalyticsPanel({ data, isAdmin = false, compact = false }: AnalyticsPanelProps) {
  const analytics = useMemo(() => {
    if (!data.length) return null

    // Monthly booking trends
    const monthlyData = data.reduce((acc, booking) => {
      const month = new Date(booking.created_at).toLocaleDateString("en-US", { month: "short" })
      acc[month] = (acc[month] || 0) + 1
      return acc
    }, {})

    const monthlyBookings = Object.entries(monthlyData).map(([month, count]) => ({
      month,
      bookings: count,
      revenue: data
        .filter((b) => new Date(b.created_at).toLocaleDateString("en-US", { month: "short" }) === month)
        .reduce((sum, b) => sum + (b.actual_price || b.estimated_price), 0),
    }))

    // Transport type distribution
    const transportData = data.reduce((acc, booking) => {
      const type = booking.transport_types?.name || "Unknown"
      acc[type] = (acc[type] || 0) + 1
      return acc
    }, {})

    const transportDistribution = Object.entries(transportData).map(([name, value]) => ({
      name,
      value,
      color: getRandomColor(),
    }))

    // Status distribution
    const statusData = data.reduce((acc, booking) => {
      acc[booking.status] = (acc[booking.status] || 0) + 1
      return acc
    }, {})

    const statusDistribution = Object.entries(statusData).map(([name, value]) => ({
      name: name.replace("_", " ").toUpperCase(),
      value,
      color: getStatusColor(name),
    }))

    // Daily revenue trend (last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - i)
      return date.toISOString().split("T")[0]
    }).reverse()

    const dailyRevenue = last7Days.map((date) => {
      const dayBookings = data.filter((b) => new Date(b.created_at).toISOString().split("T")[0] === date)
      return {
        date: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
        revenue: dayBookings.reduce((sum, b) => sum + (b.actual_price || b.estimated_price), 0),
        bookings: dayBookings.length,
      }
    })

    return {
      monthlyBookings,
      transportDistribution,
      statusDistribution,
      dailyRevenue,
    }
  }, [data])

  function getRandomColor() {
    const colors = ["#98fc03", "#00ff88", "#00ccff", "#ff6b6b", "#ffd93d", "#6c5ce7", "#fd79a8"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  function getStatusColor(status: string) {
    switch (status) {
      case "completed":
        return "#00ff88"
      case "in_progress":
        return "#98fc03"
      case "pending":
        return "#ffd93d"
      case "cancelled":
        return "#ff6b6b"
      default:
        return "#6c5ce7"
    }
  }

  if (!analytics) {
    return (
      <NeonCard className="p-6">
        <div className="text-center py-8">
          <p className="text-white/60">No data available for analytics</p>
        </div>
      </NeonCard>
    )
  }

  if (compact) {
    return (
      <NeonCard className="p-4">
        <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>

        {/* Mini Revenue Chart */}
        <div className="h-32 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.dailyRevenue}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#98fc03" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#98fc03" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="revenue" stroke="#98fc03" fillOpacity={1} fill="url(#revenueGradient)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid #98fc03",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#98fc03" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-[#98fc03]">{data.length}</p>
            <p className="text-white/60 text-xs">Total Rides</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#98fc03]">
              ${data.reduce((sum, b) => sum + (b.actual_price || b.estimated_price), 0).toFixed(0)}
            </p>
            <p className="text-white/60 text-xs">Total Spent</p>
          </div>
        </div>
      </NeonCard>
    )
  }

  return (
    <NeonCard className="p-6">
      <div className="mb-6">
        <AnimatedText
          text={isAdmin ? "Platform Analytics" : "Your Analytics"}
          className="text-2xl mb-2"
          variant="gradient"
        />
        <p className="text-white/70">Comprehensive insights and trends</p>
      </div>

      <div className="space-y-8">
        {/* Revenue Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="text-lg font-semibold text-white mb-4">Daily Revenue Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#98fc03" fontSize={12} />
                <YAxis stroke="#98fc03" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.9)",
                    border: "1px solid #98fc03",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#98fc03" }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#98fc03"
                  strokeWidth={3}
                  dot={{ fill: "#98fc03", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "#98fc03", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Monthly Bookings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Bookings</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.monthlyBookings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#98fc03" fontSize={12} />
                <YAxis stroke="#98fc03" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.9)",
                    border: "1px solid #98fc03",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#98fc03" }}
                />
                <Bar dataKey="bookings" fill="#98fc03" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Transport Type Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="text-lg font-semibold text-white mb-4">Transport Types</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.transportDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {analytics.transportDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.9)",
                      border: "1px solid #98fc03",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Status Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="text-lg font-semibold text-white mb-4">Booking Status</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.statusDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {analytics.statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.9)",
                      border: "1px solid #98fc03",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </NeonCard>
  )
}

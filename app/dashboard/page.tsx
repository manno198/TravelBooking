"use client"

import { useAuth } from "@/contexts/AuthContext"
import { UserDashboard } from "@/components/dashboard/UserDashboard"
import { AdminDashboard } from "@/components/dashboard/AdminDashboard"
import { AuthForm } from "@/components/auth/AuthForm"

export default function DashboardPage() {
  const { user, profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-2 border-[#98fc03] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white/60">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthForm mode="signin" />
  }

  return profile?.role === "admin" ? <AdminDashboard /> : <UserDashboard />
}

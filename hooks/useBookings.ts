"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/contexts/AuthContext"

export function useBookings() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchBookings()
    }
  }, [user])

  const fetchBookings = async () => {
    try {
      // Check if Supabase is configured
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        // Use mock data for demo
        const mockBookings = [
          {
            id: "1",
            user_id: user?.id,
            transport_type_id: "1",
            pickup_location: "Downtown Plaza",
            dropoff_location: "Airport Terminal 1",
            estimated_price: 25.5,
            actual_price: 24.75,
            status: "completed",
            booking_time: new Date(Date.now() - 86400000).toISOString(),
            created_at: new Date(Date.now() - 86400000).toISOString(),
            rating: 5,
            transport_types: { name: "Car", icon: "car" },
          },
          {
            id: "2",
            user_id: user?.id,
            transport_type_id: "2",
            pickup_location: "Central Station",
            dropoff_location: "Business District",
            estimated_price: 15.0,
            actual_price: null,
            status: "pending",
            booking_time: new Date(Date.now() + 3600000).toISOString(),
            created_at: new Date().toISOString(),
            rating: null,
            transport_types: { name: "Bus", icon: "bus" },
          },
          {
            id: "3",
            user_id: user?.id,
            transport_type_id: "3",
            pickup_location: "Mall Entrance",
            dropoff_location: "University Campus",
            estimated_price: 18.25,
            actual_price: 17.5,
            status: "completed",
            booking_time: new Date(Date.now() - 172800000).toISOString(),
            created_at: new Date(Date.now() - 172800000).toISOString(),
            rating: 4,
            transport_types: { name: "Shared Ride", icon: "users" },
          },
        ]
        setBookings(mockBookings)
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from("bookings")
        .select(`
          *,
          transport_types (name, icon)
        `)
        .eq("user_id", user?.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setBookings(data || [])
    } catch (error) {
      console.error("Error fetching bookings:", error)
    } finally {
      setLoading(false)
    }
  }

  const createBooking = async (bookingData: any) => {
    try {
      // Check if Supabase is configured
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        // Mock booking creation
        const newBooking = {
          id: Date.now().toString(),
          ...bookingData,
          user_id: user?.id,
          status: "pending",
          created_at: new Date().toISOString(),
          transport_types: { name: "Car", icon: "car" },
        }
        setBookings((prev) => [newBooking, ...prev])
        return { data: newBooking, error: null }
      }

      const { data, error } = await supabase
        .from("bookings")
        .insert({
          ...bookingData,
          user_id: user?.id,
        })
        .select()
        .single()

      if (error) throw error

      setBookings((prev) => [data, ...prev])
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  return {
    bookings,
    loading,
    createBooking,
    refetch: fetchBookings,
  }
}

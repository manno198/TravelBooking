import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"
import { ThemeProvider } from "@/contexts/ThemeContext"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ParallaxBackground } from "@/components/3d/ParallaxBackground"
import { ConfigNotice } from "@/components/ui/config-notice"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TransportX - Revolutionary Transportation Platform",
  description:
    "Experience the future of transportation with real-time analytics, seamless booking, and AI-powered route optimization.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white min-h-screen`}>
        <ThemeProvider>
          <AuthProvider>
            <ParallaxBackground />
            <ConfigNotice />
            <Header />
            <main className="relative z-10">{children}</main>
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

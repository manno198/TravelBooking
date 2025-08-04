"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AlertTriangle, CheckCircle, Copy, ExternalLink } from "lucide-react"
import { NeonCard } from "./neon-card"
import { NeonButton } from "./neon-button"

export function ConfigNotice() {
  const [copied, setCopied] = useState(false)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const isConfigured = supabaseUrl && supabaseAnonKey && 
    supabaseUrl !== "your_supabase_project_url_here" && 
    supabaseAnonKey !== "your_supabase_anon_key_here"

  if (isConfigured) {
    return null
  }

  const copySetupInstructions = () => {
    const instructions = `# TransportX Supabase Setup

## 1. Create Supabase Project
1. Go to https://supabase.com
2. Create a new project
3. Get your project URL and anon key from Settings → API

## 2. Update Environment Variables
Create .env.local file:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
\`\`\`

## 3. Set Up Database
1. Go to SQL Editor in Supabase dashboard
2. Run the complete-setup.sql script from scripts/
3. Configure Authentication settings

## 4. Test the Application
Restart your dev server and test at http://localhost:3000`

    navigator.clipboard.writeText(instructions)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 left-4 right-4 z-50"
    >
      <NeonCard className="p-6 border-yellow-500/30 bg-yellow-500/10">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">
              Supabase Configuration Required
            </h3>
            <p className="text-white/80 mb-4">
              TransportX needs Supabase to function properly. Please configure your Supabase project to enable:
            </p>
            
            <ul className="text-white/70 text-sm space-y-1 mb-4">
              <li>• User authentication and profiles</li>
              <li>• Booking management and storage</li>
              <li>• Real-time features and analytics</li>
              <li>• Admin dashboard functionality</li>
            </ul>

            <div className="flex flex-wrap gap-2">
              <NeonButton
                size="sm"
                onClick={copySetupInstructions}
                className="bg-yellow-500/20 border-yellow-500/50 hover:bg-yellow-500/30"
              >
                {copied ? (
                  <>
                    <CheckCircle size={16} className="mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} className="mr-2" />
                    Copy Setup Guide
                  </>
                )}
              </NeonButton>
              
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                <ExternalLink size={16} className="mr-2" />
                Go to Supabase
              </a>
            </div>
          </div>
        </div>
      </NeonCard>
    </motion.div>
  )
}

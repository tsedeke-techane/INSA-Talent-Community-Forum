"use client"

import { Dashboard } from "@/components/dashboard"
import { AuthProvider, useAuth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { demoUsers } from "@/lib/demo-data"

export default function StudentPage() {
  const { user } = useAuth()
  const router = useRouter()

  // Find the matching demo user
  const demoUser = demoUsers.find(u => u.email === user?.email)

  // Redirect if not logged in
  useEffect(() => {
  if (user?.role === "admin") {
    router.push("/admin")
  }
}, [user, router])

if (!user) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p>Loading...</p>
      </div>
    </div>
  )
}
  

  return (
    <div className="min-h-screen bg-white">
        <AuthProvider>
          <Dashboard />
        </AuthProvider>
    </div>
  )
}
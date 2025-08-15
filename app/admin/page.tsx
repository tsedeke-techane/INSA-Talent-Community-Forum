"use client"

import { AdminDashboard } from "@/components/admin-dashboard"
import { Header } from "@/components/header"
import { AuthProvider } from "@/lib/auth"

export default function AdminPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <AdminDashboard />
      </div>
    </AuthProvider>
  )
}

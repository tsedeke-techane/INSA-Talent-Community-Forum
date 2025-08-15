"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { FAQ } from "@/components/faq"
import { Contact } from "@/components/contact"
import { MemberAccess } from "@/components/member-access"
import { Footer } from "@/components/footer"
import { Dashboard } from "@/components/dashboard"
import { AuthProvider, useAuth } from "@/lib/auth"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

const faqData = [
  {
    question: "Who can use INSA Talent Community Platform?",
    answer:
      "The INSA Talent Community Platform is exclusively for students enrolled in INSA's training programs and alumni. Only official INSA members can log in and participate in discussions. The public can view general information, but interactive features require member authentication.",
  },
  {
    question: "How to join INSA Talent Community?",
    answer:
      "You cannot register directly on the website. INSA membership is required to access the platform. New users are added through the admin system after completing an INSA training program or camp. If you're an INSA member and don't have access, please contact your program coordinator.",
  },

  {
    question: "How can I participate in technical discussions?",
    answer:
      "You need to be an INSA member with login credentials. Once logged in, you can participate through our Technical Q&A forum, which is the main feature of the platform. Post your technical questions, provide answers to help others, engage in discussions within your batch group, and share knowledge with the community.",
  },
  {
    question: "I'm an INSA member but don't have access. What should I do?",
    answer:
      "Please contact your program coordinator or the INSA administration office. They can verify your membership status and add you to the platform through the admin system. Make sure to provide your full name, batch number, and program details when making the request.",
  },
]

function AppContent() {
  const { user } = useAuth()
  const [showDashboard, setShowDashboard] = useState(false)
  const router = useRouter()

  // Handle admin redirect
  useEffect(() => {
    if (user?.role === "admin") {
      router.push("/admin")
    }
  }, [user, router])

  // Don't render anything for admin users (they'll be redirected)
  if (user?.role === "admin") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Redirecting to admin dashboard...</p>
        </div>
      </div>
    )
  }

  const handleProfileClick = () => {
    if (user) {
      setShowDashboard(true)
    }
  }

  const handleHomeClick = () => {
    setShowDashboard(false)
  }

  // Show dashboard for logged-in users when requested
  if (user && showDashboard) {
    return (
      <div className="min-h-screen bg-white">
        <Header onProfileClick={handleProfileClick} onHomeClick={handleHomeClick} />
        <Dashboard />
      </div>
    )
  }

  // Show landing page (default view)
  return (
    <div className="min-h-screen bg-white">
      <Header onProfileClick={handleProfileClick} onHomeClick={handleHomeClick} />
      <Hero />
      <Features />
      <HowItWorks />
      <FAQ faqData={faqData} />
      <Contact />
      {/* <MemberAccess /> */}
      <Footer />
    </div>
  )
}

export default function HomePage() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

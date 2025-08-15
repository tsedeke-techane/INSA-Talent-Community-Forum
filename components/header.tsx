"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { LoginModal } from "./login-modal"
import { NotificationsDropdown } from "./notifications-dropdown"
import { useAuth } from "@/lib/auth"
import { User, LogOut, Home, Menu, X } from "lucide-react"

interface HeaderProps {
  onProfileClick?: () => void
  onHomeClick?: () => void
}

export function Header({ onProfileClick, onHomeClick }: HeaderProps) {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const { user, logout } = useAuth()
  const userMenuRef = useRef<HTMLDivElement>(null)

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    setShowMobileMenu(false)
  }

  const handleHomeClick = () => {
    onHomeClick?.()
    setShowMobileMenu(false)
  }

  // Close user dropdown on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener("click", onDocClick)
    return () => document.removeEventListener("click", onDocClick)
  }, [])

  return (
    <>
      <header className="border-b bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            {/* Logo + Title */}
            <div className="flex items-center space-x-3">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kcONV1qDwYBblRM9gH7jSKMIenhtSX.png"
                alt="INSA - Information Network Security Administration"
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg?height=40&width=40&text=INSA"
                }}
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-800">INSA Talent Platform</span>
                <span className="text-xs text-gray-500 hidden sm:block">
                  Information Network Security Administration
                </span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={handleHomeClick}
                className="text-gray-600 hover:text-blue-600 flex items-center space-x-1 transition-colors"
                aria-label="Go to Home"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </button>
              <a href="#contact" className="text-gray-600 hover:text-blue-600">
                Contact
              </a>

              {user ? (
                <div className="flex items-center space-x-4">
                  {/* Notifications */}
                  <NotificationsDropdown />

                  {/* User Menu */}
                  <div className="relative" ref={userMenuRef}>
                    <button
                      onClick={() => setShowUserMenu((s) => !s)}
                      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
                      aria-haspopup="menu"
                      aria-expanded={showUserMenu}
                    >
                      <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-8 h-8 rounded-full" />
                      <span className="max-w-[140px] truncate">{user.name}</span>
                    </button>

                    {showUserMenu && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50"
                      >
                        <button
                          onClick={() => {
                            onProfileClick?.()
                            setShowUserMenu(false)
                          }}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                        >
                          <User className="h-4 w-4" />
                          <span>Profile</span>
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <Button onClick={() => setShowLoginModal(true)} className="bg-blue-600 hover:bg-blue-700">
                  Login
                </Button>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                aria-label={showMobileMenu ? "Close menu" : "Open menu"}
                aria-expanded={showMobileMenu}
                aria-controls="mobile-nav"
                onClick={() => setShowMobileMenu((s) => !s)}
                className="p-2 rounded-md border text-gray-700 hover:bg-gray-50"
              >
                {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {showMobileMenu && (
          <div id="mobile-nav" className="md:hidden border-t bg-white">
            <div className="container mx-auto px-4 py-3 space-y-2">
              <button
                onClick={handleHomeClick}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-gray-700"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </button>
              <a
                href="#contact"
                onClick={() => setShowMobileMenu(false)}
                className="block w-full px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700"
              >
                Contact
              </a>

              <div className="pt-2 border-t">
                {user ? (
                  <div className="flex items-center justify-between gap-3 py-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-9 h-9 rounded-full" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          onProfileClick?.()
                          setShowMobileMenu(false)
                        }}
                      >
                        Profile
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleLogout}>
                        Logout
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={() => {
                      setShowLoginModal(true)
                      setShowMobileMenu(false)
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    Member Login
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  )
}

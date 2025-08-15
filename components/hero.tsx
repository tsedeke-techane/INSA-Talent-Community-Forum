"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LoginModal } from "./login-modal"
import { useAuth } from "@/lib/auth"

export function Hero() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const { user } = useAuth()

  const handleLoginClick = () => {
    if (!user) {
      setShowLoginModal(true)
    }
  }

  return (
    <>
      <section className="relative py-20 overflow-hidden min-h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-blue-50/30"></div>

        {/* Left side animated pattern - very subtle */}
        <div className="absolute left-0 top-0 w-1/4 h-full opacity-5 pointer-events-none">
          <div
            className="absolute inset-0 bg-no-repeat bg-contain"
            style={{
              backgroundImage: "url('/decorative-pattern.png')",
              backgroundPosition: "left center",
              backgroundSize: "120%",
              animation: "gentleFloat 12s ease-in-out infinite",
            }}
          />
          <div
            className="absolute inset-0 bg-no-repeat bg-contain"
            style={{
              backgroundImage: "url('/decorative-pattern.png')",
              backgroundPosition: "left center",
              backgroundSize: "100%",
              opacity: 0.3,
              animation: "subtleShift 15s ease-in-out infinite reverse",
            }}
          />
        </div>

        {/* Right side animated pattern - very subtle */}
        <div className="absolute right-0 top-0 w-1/4 h-full opacity-5 pointer-events-none">
          <div
            className="absolute inset-0 bg-no-repeat bg-contain"
            style={{
              backgroundImage: "url('/decorative-pattern.png')",
              backgroundPosition: "right center",
              backgroundSize: "120%",
              transform: "scaleX(-1)",
              animation: "gentleFloat 14s ease-in-out infinite reverse",
            }}
          />
          <div
            className="absolute inset-0 bg-no-repeat bg-contain"
            style={{
              backgroundImage: "url('/decorative-pattern.png')",
              backgroundPosition: "right center",
              backgroundSize: "100%",
              transform: "scaleX(-1)",
              opacity: 0.3,
              animation: "subtleShift 18s ease-in-out infinite",
            }}
          />
        </div>

        {/* Additional subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/10 via-transparent to-purple-50/10 pointer-events-none"></div>

        {/* Center logo background */}
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-8"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kcONV1qDwYBblRM9gH7jSKMIenhtSX.png')",
            backgroundPosition: "center",
            backgroundSize: "600px",
          }}
        ></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-black mb-4 leading-tight">INSA Talent Community</h1>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-500 mb-8 leading-tight">Collaboration Platform</h2>
          <div className="mb-8">
            <p className="text-lg md:text-xl text-gray-700 mb-2">
              A digital space for INSA students and alumni to connect,
            </p>
            <p className="text-lg md:text-xl text-gray-700">collaborate, and grow together in technology.</p>
          </div>
          <Button
            onClick={handleLoginClick}
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-8 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Only for INSA members
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            *Only for INSA members. New users are added through the admin system.
          </p>
        </div>

        {/* Custom CSS for very subtle animations */}
        <style jsx>{`
          @keyframes gentleFloat {
            0%, 100% {
              transform: translateY(0px) translateX(0px);
              opacity: 0.05;
            }
            25% {
              transform: translateY(-3px) translateX(2px);
              opacity: 0.03;
            }
            50% {
              transform: translateY(-5px) translateX(-1px);
              opacity: 0.07;
            }
            75% {
              transform: translateY(-2px) translateX(3px);
              opacity: 0.04;
            }
          }

          @keyframes subtleShift {
            0%, 100% {
              transform: translateX(0px) rotate(0deg);
              opacity: 0.02;
            }
            33% {
              transform: translateX(5px) rotate(0.5deg);
              opacity: 0.06;
            }
            66% {
              transform: translateX(-3px) rotate(-0.3deg);
              opacity: 0.04;
            }
          }

          @keyframes fadeInOut {
            0%, 100% {
              opacity: 0.02;
            }
            50% {
              opacity: 0.08;
            }
          }

          /* Very subtle glow effect on hover */
          .bg-blue-600:hover {
            box-shadow: 0 0 30px rgba(37, 99, 235, 0.3);
          }
        `}</style>
      </section>

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  )
}

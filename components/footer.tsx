export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kcONV1qDwYBblRM9gH7jSKMIenhtSX.png"
              alt="INSA - Information Network Security Administration"
              className="w-8 h-8 object-contain"
              onError={(e) => {
                e.currentTarget.src = "/placeholder.svg?height=32&width=32&text=INSA"
              }}
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold">INSA</span>
              <span className="text-xs text-gray-400">Talent Platform</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm text-center md:text-right">
            © 2025 INSA. Empowering Ethiopia's next generation of tech leaders.
          </p>
        </div>
      </div>
    </footer>
  )
}

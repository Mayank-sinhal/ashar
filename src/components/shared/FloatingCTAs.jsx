import { Phone, MessageCircle } from 'lucide-react'

export function FloatingCTAs() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Phone CTA */}
      <a
        href="tel:+919876543210"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-400 text-white shadow-lg hover:scale-110 hover:bg-primary-500 transition-all duration-300"
        aria-label="Call Us"
      >
        <Phone className="h-6 w-6" />
      </a>
      {/* WhatsApp CTA */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:bg-[#20b858] transition-all duration-300 relative"
        aria-label="WhatsApp Us"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute top-0 right-0 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
      </a>
    </div>
  )
}

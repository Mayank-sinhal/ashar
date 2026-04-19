import { Container } from '@/components/ui'
import { MapPin, Phone, MessageCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface-900 pt-16 pb-8 text-surface-300">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-12">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-serif font-bold text-white mb-2 flex flex-col leading-tight">
              <span className="text-primary-400">Ashar</span>
              <span className="text-sm font-sans font-medium tracking-widest uppercase text-surface-400">Interior POP</span>
            </h3>
            <p className="text-surface-400 max-w-sm">
              Design your dream with us. 10+ years of delivering premium ceiling and wall paneling solutions with unmatched finishing.
            </p>
          </div>

          {/* Contact Col */}
          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-serif font-semibold text-white mb-2">Get In Touch</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-white transition-colors">
                <div className="p-2 bg-surface-800 rounded-full text-primary-400">
                  <Phone className="w-4 h-4" />
                </div>
                +91 98765 43210
              </a>
              <a href="https://wa.me/919876543210" className="flex items-center gap-3 hover:text-white transition-colors">
                <div className="p-2 bg-surface-800 rounded-full text-green-400">
                  <MessageCircle className="w-4 h-4" />
                </div>
                WhatsApp Us
              </a>
              <div className="flex items-start gap-3 mt-2 text-surface-400">
                <div className="p-2 bg-surface-800 rounded-full text-primary-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Neemuch, Madhya Pradesh<br/>(Serving surrounding areas)</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-serif font-semibold text-white mb-2">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <a href="#services" className="hover:text-white transition-colors w-fit">Our Services</a>
              <a href="#gallery" className="hover:text-white transition-colors w-fit">Project Gallery</a>
              <a href="#why-us" className="hover:text-white transition-colors w-fit">Why Choose Us</a>
              <a href="#quote" className="hover:text-white transition-colors w-fit">Get Free Quote</a>
            </nav>
          </div>
        </div>

        <div className="border-t border-surface-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-surface-500">
          <p>&copy; {currentYear} Ashar Interior POP. All rights reserved.</p>
          <p>Crafted for Premium Interiors</p>
        </div>
      </Container>
    </footer>
  )
}

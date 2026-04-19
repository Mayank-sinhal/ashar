import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (path, id) => {
    setIsMobileMenuOpen(false)
    if (path) {
      navigate(path)
      window.scrollTo(0, 0)
    } else if (id) {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          const element = document.getElementById(id)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100)
      } else {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  return (
    <header
      id="main-header"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'glass shadow-sm py-3' 
          : 'bg-transparent py-5'
      )}
    >
      <Container>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick(null, 'hero')}
            className="text-2xl font-serif font-bold text-surface-900 flex flex-col items-start leading-tight hover:opacity-80 transition-opacity"
          >
            <span className="text-primary-600">Ashar</span>
            <span className="text-sm font-sans font-medium tracking-widest uppercase text-surface-500">Interior POP</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/about" className="text-surface-700 hover:text-primary-600 font-medium transition-colors">About</Link>
            <Link to="/services" className="text-surface-700 hover:text-primary-600 font-medium transition-colors">Services</Link>
            <button onClick={() => handleNavClick('/gallery', null)} className="text-surface-700 hover:text-primary-600 font-medium transition-colors">Gallery</button>
            <button onClick={() => handleNavClick(null, 'process')} className="text-surface-700 hover:text-primary-600 font-medium transition-colors">Process</button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
             <div className="flex items-center gap-2 text-surface-800 font-medium">
               <Phone className="h-4 w-4 text-primary-500" />
               <a href="tel:+919876543210" className="hover:text-primary-600">+91 98765 43210</a>
             </div>
             <Button 
                onClick={() => handleNavClick(null, 'quote')}
                className="bg-primary-500 hover:bg-primary-600 text-white"
             >
               Get Quote
             </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-surface-800 hover:bg-surface-100 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <div 
        className={cn(
          "fixed inset-0 top-[72px] bg-white z-40 transition-transform duration-300 md:hidden flex flex-col p-6",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-6 text-xl font-medium mt-8">
          <button onClick={() => handleNavClick(null, 'hero')} className="text-left py-2 border-b border-surface-100">Home</button>
          <button onClick={() => handleNavClick('/about', null)} className="text-left py-2 border-b border-surface-100">About Us</button>
          <button onClick={() => handleNavClick('/services', null)} className="text-left py-2 border-b border-surface-100">Our Services</button>
          <button onClick={() => handleNavClick('/gallery', null)} className="text-left py-2 border-b border-surface-100">Gallery</button>
          <button onClick={() => handleNavClick(null, 'process')} className="text-left py-2 border-b border-surface-100">How It Works</button>
        </nav>
        
        <div className="mt-12 flex flex-col gap-4">
          <Button 
            as="a" 
            href="tel:+919876543210" 
            variant="outline" 
            size="lg" 
            className="w-full justify-center border-primary-500 text-primary-700"
          >
            Call +91 98765 43210
          </Button>
          <Button 
            onClick={() => handleNavClick(null, 'quote')}
            size="lg" 
            className="w-full justify-center bg-primary-500 hover:bg-primary-600 text-white"
          >
            Request Free Quote
          </Button>
        </div>
      </div>
    </header>
  )
}

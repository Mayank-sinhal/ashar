import { useEffect } from 'react'
import { Container, Button, Card, Input } from '@/components/ui'
import { Phone, MessageCircle, MapPin, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = "Contact Us | Ashar Interior POP"
  }, [])

  return (
    <main className="flex-1 bg-surface-50 pt-24 pb-0 relative">
      {/* PAGE HEADER */}
      <section className="bg-surface-900 py-16 text-center text-white px-4 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl"></div>
        
        <Container className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-surface-300 max-w-2xl mx-auto">
            Get in touch for fast and reliable interior services
          </p>
        </Container>
      </section>

      {/* MAIN CONTENT SECTION */}
      <section className="py-12 md:py-20 px-4 -mt-10 relative z-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            
            {/* PRIMARY CONTACT ACTIONS & QUICK INFO */}
            <div className="flex flex-col gap-8">
              {/* Trust Line */}
              <div className="bg-white p-6 rounded-2xl shadow-lg shadow-surface-200/50 border border-surface-100 flex items-start gap-4 transform transition-all duration-300 hover:translate-y-[-2px]">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl shrink-0">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-surface-900">Why Choose Us?</h3>
                  <p className="text-surface-600 mt-1">10+ years experience  •  500+ successful projects</p>
                </div>
              </div>

              {/* Big Buttons */}
              <div className="flex flex-col gap-4">
                <p className="text-sm font-bold text-surface-500 uppercase tracking-widest pl-2">Quick response guaranteed</p>
                
                <a href="tel:+919876543210" className="block w-full group">
                  <div className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-surface-900 text-white rounded-2xl text-xl font-bold shadow-xl shadow-surface-900/20 group-hover:bg-primary-500 transition-all duration-300 transform group-hover:-translate-y-1 group-active:scale-[0.98] border border-surface-800">
                    <Phone className="w-7 h-7" />
                    Call Now: +91 98765 43210
                  </div>
                </a>
                
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="block w-full group">
                  <div className="flex items-center justify-center gap-3 w-full py-5 px-6 bg-[#25D366] text-white rounded-2xl text-xl font-bold shadow-xl shadow-green-500/20 group-hover:bg-[#20b858] transition-all duration-300 transform group-hover:-translate-y-1 group-active:scale-[0.98]">
                    <MessageCircle className="w-7 h-7" />
                    WhatsApp Chat
                  </div>
                </a>
              </div>

              {/* Service Area */}
              <div className="mt-2 flex items-start gap-4 bg-white p-6 rounded-2xl shadow-sm border border-surface-100">
                <div className="p-3 bg-primary-50 rounded-xl shrink-0">
                  <MapPin className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h4 className="font-bold text-surface-900 text-lg mb-1">Service Area</h4>
                  <p className="text-surface-600">Based in Neemuch, serving nearby locations</p>
                </div>
              </div>
            </div>

            {/* SHORT CONTACT FORM */}
            <Card className="p-8 shadow-xl shadow-surface-200/50 border-surface-100 lg:ml-4 rounded-3xl">
              <h3 className="text-2xl font-bold font-serif text-surface-900 mb-2">Request a Call Back</h3>
              <p className="text-surface-500 mb-8 text-sm">Fill out the form and we will contact you shortly.</p>
              
              <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); alert("Thanks! We will call back shortly.") }}>
                <Input label="Name" placeholder="Your Name" required />
                <Input label="Phone Number" type="tel" placeholder="Your Phone Number" required />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-surface-700">Requirement</label>
                  <textarea 
                    rows="4" 
                    className="w-full px-4 py-3 rounded-xl text-sm bg-surface-50 border border-surface-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all placeholder:text-surface-400"
                    placeholder="E.g. I need POP work for my living room..."
                    required
                  ></textarea>
                </div>
                <Button type="submit" size="lg" className="w-full mt-4 text-lg py-6 font-bold bg-primary-500 hover:bg-primary-600 text-white rounded-xl shadow-lg shadow-primary-500/30">
                  Request a Call Back
                </Button>
              </form>
            </Card>

          </div>
        </Container>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 bg-surface-900 text-center px-4 relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8 leading-tight">Ready to Start Your <span className="text-primary-400">Interior Work?</span></h2>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                 <Button as="a" href="tel:+919876543210" size="lg" className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white border-0 py-6 px-8 rounded-full font-bold text-lg inline-flex shadow-lg shadow-primary-500/25">
                   <Phone className="w-5 h-5 mr-2"/>
                   Call Now
                 </Button>
                 <Button as="a" href="https://wa.me/919876543210" target="_blank" size="lg" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20b858] text-white border-0 py-6 px-8 rounded-full font-bold text-lg inline-flex shadow-lg shadow-green-500/25">
                   <MessageCircle className="w-5 h-5 mr-2"/>
                   WhatsApp
                 </Button>
             </div>
          </div>
        </Container>
      </section>

      {/* STICKY BOTTOM BAR FOR MOBILE */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-3 bg-white/90 backdrop-blur-md border-t border-surface-200 z-50 flex gap-3 pb-8 pt-3">
        <a href="tel:+919876543210" className="flex-1 flex justify-center items-center gap-2 py-3.5 bg-surface-900 text-white rounded-xl font-bold shadow-md active:scale-95 transition-transform text-[15px]">
          <Phone className="w-5 h-5" />
          Call
        </a>
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-3.5 bg-[#25D366] text-white rounded-xl font-bold shadow-md active:scale-95 transition-transform text-[15px]">
          <MessageCircle className="w-5 h-5" />
          WhatsApp
        </a>
      </div>
      
      {/* Spacer so content isn't hidden behind fixed bar on mobile */}
      <div className="h-24 md:hidden bg-surface-900"></div>
    </main>
  )
}

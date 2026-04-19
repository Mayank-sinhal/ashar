import { Link } from 'react-router-dom'
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Clock, Award, Star, CheckCircle2 } from 'lucide-react'
import { Container, Button, Card, CardBody } from '@/components/ui'
import PageWrapper from '@/components/layout/PageWrapper'
import { FloatingCTAs } from '@/components/shared/FloatingCTAs'

export default function HomePage() {
  const scrollToQuote = () => {
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageWrapper className="bg-surface-50">
      <FloatingCTAs />

      {/* 1. HERO SECTION */}
      <section 
        id="hero" 
        className="relative min-h-[90vh] md:min-h-screen flex items-center pt-20"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Premium POP False Ceiling" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950/90 via-surface-900/60 to-surface-900/40 mix-blend-multiply" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left flex flex-col items-center md:items-start animate-slide-up">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-900/50 backdrop-blur-md border border-white/10 text-primary-200 text-sm font-medium mb-6">
              <Award className="h-4 w-4" />
              10+ Years Experience in Neemuch
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
              Transform Your Space Into a Masterpiece
            </h1>

            <p className="text-lg md:text-xl text-surface-200 mb-10 max-w-2xl leading-relaxed">
              Design your dream with us. Premium POP ceilings, PVC panels, and wall designs with high-quality finishing.
            </p>

            {/* Mobile-first CTA stack */}
            <div className="flex flex-col w-full sm:flex-row gap-4 sm:w-auto">
              <Button 
                as="a"
                href="tel:+919876543210"
                size="xl" 
                className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-semibold text-base"
                leftIcon={<Phone className="h-5 w-5" />}
              >
                Call Now
              </Button>
              <Button 
                as="a"
                href="https://wa.me/919876543210"
                size="xl"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20b858] text-white font-semibold text-base"
                leftIcon={<MessageCircle className="h-5 w-5" />}
              >
                WhatsApp
              </Button>
              <Button 
                onClick={scrollToQuote}
                variant="outline" 
                size="xl"
                className="w-full sm:w-auto border-white text-white hover:bg-white/10"
              >
                Get Quote
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-primary-900 text-white py-6 md:py-8 border-y border-primary-800">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 divide-x divide-primary-800">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-center md:text-left px-2">
              <div className="text-3xl md:text-4xl leading-none font-bold text-primary-400 font-serif">500+</div>
              <div className="text-sm md:text-base font-medium text-primary-100 leading-tight">Projects<br/>Completed</div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-center md:text-left px-2">
              <div className="text-3xl md:text-4xl leading-none font-bold text-primary-400 font-serif">10+</div>
              <div className="text-sm md:text-base font-medium text-primary-100 leading-tight">Years<br/>Experience</div>
            </div>
            <div className="col-span-2 lg:col-span-1 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-center md:text-left px-2 border-t lg:border-t-0 lg:border-l border-primary-800 pt-6 lg:pt-0">
              <div className="p-3 bg-surface-800/50 rounded-full text-primary-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="text-sm md:text-base font-medium text-primary-100 leading-tight">Serving Neemuch<br/>& Nearby Areas</div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. SERVICES PREVIEW */}
      <section id="services" className="py-20 md:py-28 bg-surface-50">
        <Container>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-surface-900 mb-4">Our Premium Services</h2>
            <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Service 1 */}
            <Card className="overflow-hidden group border-none shadow-md" hover>
              <div className="h-64 overflow-hidden relative">
                 <img src="/hero-bg.png" alt="POP False Ceiling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <h3 className="absolute bottom-4 left-6 text-2xl font-serif font-bold text-white">POP False Ceiling</h3>
              </div>
              <CardBody className="bg-white p-6">
                <p className="text-surface-600 mb-6 line-clamp-3">Classic elegance with smooth curves. We craft intricate designs that bring timeless beauty to your living spaces.</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700 transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardBody>
            </Card>

            {/* Service 2 */}
            <Card className="overflow-hidden group border-none shadow-md" hover>
              <div className="h-64 overflow-hidden relative">
                 <img src="/pvc-ceiling.png" alt="PVC Ceiling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <h3 className="absolute bottom-4 left-6 text-2xl font-serif font-bold text-white">PVC Ceiling</h3>
              </div>
              <CardBody className="bg-white p-6">
                <p className="text-surface-600 mb-6 line-clamp-3">Moisture-proof and highly durable. Perfect for contemporary offices, shops, and moisture-prone areas.</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700 transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardBody>
            </Card>

            {/* Service 3 */}
            <Card className="overflow-hidden group border-none shadow-md" hover>
              <div className="h-64 overflow-hidden relative">
                 <img src="/wall-paneling.png" alt="Wall Paneling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <h3 className="absolute bottom-4 left-6 text-2xl font-serif font-bold text-white">Wall Paneling</h3>
              </div>
              <CardBody className="bg-white p-6">
                <p className="text-surface-600 mb-6 line-clamp-3">Create statement walls that add depth, texture, and character. Elevate bedrooms, TV units, and lounges.</p>
                <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700 transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardBody>
            </Card>
          </div>
        </Container>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section id="why-us" className="py-20 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-surface-900 mb-4">Why Ashar Interior?</h2>
              <p className="text-lg text-surface-600 mb-10">We don't just complete projects; we build trust through impeccable quality and reliable service.</p>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-surface-900 mb-1">Fast Work Delivery</h4>
                    <p className="text-surface-600 leading-relaxed">We respect your time. Projects are executed swiftly without compromising on quality.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-surface-900 mb-1">Better Finishing</h4>
                    <p className="text-surface-600 leading-relaxed">Our 10+ years of expertise ensures flawless, smooth edges and premium finishes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-surface-900 mb-1">Affordable Pricing</h4>
                    <p className="text-surface-600 leading-relaxed">Luxury looks without the hidden costs. Get the best value for your investment.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative">
              {/* Decorative image composition */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square lg:aspect-[4/3] max-w-md mx-auto">
                <img src="/wall-paneling.png" alt="High quality finishing" className="w-full h-full object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
              </div>
              <div className="hidden md:flex absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl items-center gap-4 border border-surface-100">
                <div className="text-5xl font-serif font-bold text-primary-500">10+</div>
                <div className="text-sm font-semibold text-surface-700 leading-tight uppercase tracking-wider">Years of<br/>Trust</div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section id="gallery" className="py-20 md:py-28 bg-surface-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-surface-900 mb-4">Sample Transformations</h2>
            <p className="text-surface-600 max-w-2xl mx-auto">Browse through our completed spaces that showcase our attention to detail.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-10">
            {/* Gallery Item 1 */}
            <div className="col-span-2 md:col-span-2 row-span-2 aspect-[4/3] rounded-xl overflow-hidden group">
              <img src="/hero-bg.png" alt="Living Room POP" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Gallery Item 2 */}
            <div className="col-span-1 rounded-xl overflow-hidden group aspect-square">
              <img src="/pvc-ceiling.png" alt="Office PVC Ceiling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Gallery Item 3 */}
            <div className="col-span-1 rounded-xl overflow-hidden group aspect-square">
              <img src="/wall-paneling.png" alt="Bedroom Wall Paneling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Gallery Item 4 */}
            <div className="col-span-2 rounded-xl overflow-hidden group aspect-[2/1]">
               <img src="/hero-bg.png" alt="Commercial Ceiling" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>

          <div className="flex justify-center">
            <Button as={Link} to="/gallery" size="lg" variant="outline" className="border-primary-500 text-primary-600 hover:bg-primary-50 font-semibold px-8 border-2">
              View Full Gallery
            </Button>
          </div>
        </Container>
      </section>

      {/* 6. PROCESS SECTION */}
      <section id="process" className="py-20 bg-surface-900 text-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">How It Works</h2>
            <div className="w-16 h-1 bg-primary-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative max-w-5xl mx-auto">
             {/* Timeline connecting line (desktop only) */}
             <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-0.5 bg-surface-700 z-0"></div>

             {[
               { num: "01", title: "Contact", desc: "Call or WhatsApp us" },
               { num: "02", title: "Site Visit", desc: "We measure & assess" },
               { num: "03", title: "Design", desc: "You approve the plan & quote" },
               { num: "04", title: "Execution", desc: "Fast, clean installation" },
             ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center relative z-10">
                   <div className="w-24 h-24 rounded-full bg-surface-800 border-4 border-surface-900 shadow-[0_0_0_2px_rgba(201,169,78,0.3)] flex items-center justify-center text-3xl font-serif font-bold text-primary-400 mb-6">
                     {step.num}
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                   <p className="text-surface-400 text-sm">{step.desc}</p>
                </div>
             ))}
          </div>
        </Container>
      </section>

      {/* 7. FINAL CTA SECTION */}
      <section id="quote" className="py-24 bg-primary-50 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary-200 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary-200 rounded-full blur-3xl opacity-50" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-surface-900 leading-tight mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg text-surface-600 mb-10">
            Get a free quote today. We guarantee high-quality finishing at affordable pricing.
          </p>

          {/* Large CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
                as="a"
                href="tel:+919876543210"
                size="xl" 
                className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-semibold shadow-lg shadow-primary-500/20"
                leftIcon={<Phone className="h-5 w-5" />}
              >
                Call +91 98765 43210
              </Button>
              <Button 
                as="a"
                href="https://wa.me/919876543210"
                size="xl"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20b858] text-white font-semibold shadow-lg shadow-[#25D366]/20"
                leftIcon={<MessageCircle className="h-5 w-5" />}
              >
                Chat on WhatsApp
              </Button>
          </div>
        </Container>
      </section>

    </PageWrapper>
  )
}

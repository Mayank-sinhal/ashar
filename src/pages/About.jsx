import { Phone, MessageCircle, CheckCircle2, ShieldCheck, MapPin, Target, Lightbulb, PenTool, Award, Briefcase, Star, Clock } from 'lucide-react'
import { Container, Button, Card, CardBody } from '@/components/ui'
import PageWrapper from '@/components/layout/PageWrapper'
import { FloatingCTAs } from '@/components/shared/FloatingCTAs'

export default function AboutPage() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageWrapper className="bg-surface-50 pt-24 pb-12">
      <FloatingCTAs />

      {/* 1. PAGE HEADER */}
      <section className="relative py-16 md:py-24 bg-surface-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            {/* Background pattern or image could go here */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/40 via-surface-900 to-surface-900"></div>
        </div>
        
        <Container className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            About Ashar Interior POP
          </h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto mb-8 font-medium">
            Delivering quality interior solutions with precision and trust
          </p>
          <Button 
            as="a"
            href="tel:+919876543210"
            size="lg" 
            className="bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/20"
            leftIcon={<Phone className="h-5 w-5" />}
          >
            Call Now
          </Button>
        </Container>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-surface-900 mb-6">Who We Are</h2>
            <p className="text-lg text-surface-600 leading-relaxed">
              Ashar Interior POP is a premier contractor specializing in high-quality false ceiling and wall paneling solutions. With exactly <strong>10+ years of dedicated experience</strong>, we transform residential and commercial spaces into stunning environments. Our team combines technical expertise with premium materials to deliver flawless and durable finishes that elevate your property's value and aesthetics.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. EXPERIENCE & SCALE */}
      <section className="py-12 bg-surface-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="bg-primary-900 text-white border-none shadow-lg text-center p-8">
              <Award className="w-12 h-12 text-primary-400 mx-auto mb-4" />
              <div className="text-4xl font-serif font-bold text-primary-400 mb-2">10+ Years</div>
              <div className="text-xl font-semibold mb-3">of Experience</div>
              <p className="text-primary-100/80 text-sm leading-relaxed">
                A decade of perfecting interior craftsmanship, guaranteeing reliable and professional service for every client.
              </p>
            </Card>

            <Card className="bg-white border-surface-200 shadow-md text-center p-8">
              <Briefcase className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <div className="text-4xl font-serif font-bold text-surface-900 mb-2">500+</div>
              <div className="text-xl font-semibold text-surface-700 mb-3">Projects Completed</div>
              <p className="text-surface-600 text-sm leading-relaxed">
                Successfully executing a diverse range of projects including modern homes, corporate offices, and retail showrooms.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* 4. OUR EXPERTISE */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-surface-900 mb-4">Our Core Expertise</h2>
            <div className="w-16 h-1 bg-primary-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-none shadow-sm bg-surface-50 hover:shadow-md transition-shadow">
              <CardBody className="p-6 md:p-8 text-center">
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Star className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-3">POP False Ceiling</h3>
                <p className="text-surface-600 leading-relaxed">
                  Precision-crafted designs focusing on seamless edges and smooth, high-quality finishing for an elegant look.
                </p>
              </CardBody>
            </Card>

            <Card className="border-none shadow-sm bg-surface-50 hover:shadow-md transition-shadow">
              <CardBody className="p-6 md:p-8 text-center">
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-3">PVC Ceiling</h3>
                <p className="text-surface-600 leading-relaxed">
                  Durable, moisture-resistant, and low-maintenance ceiling solutions installed with structural integrity and care.
                </p>
              </CardBody>
            </Card>

            <Card className="border-none shadow-sm bg-surface-50 hover:shadow-md transition-shadow">
              <CardBody className="p-6 md:p-8 text-center">
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <PenTool className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 mb-3">Wall Paneling</h3>
                <p className="text-surface-600 leading-relaxed">
                  Premium wall treatments engineered to perfection, providing long-lasting texture and modern aesthetics.
                </p>
              </CardBody>
            </Card>
          </div>
        </Container>
      </section>

      {/* 5. WHY CLIENTS TRUST US */}
      <section className="py-16 bg-surface-900 text-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4">Why Clients Trust Us</h2>
            <div className="w-16 h-1 bg-primary-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="flex gap-4 p-6 rounded-2xl bg-surface-800 border border-surface-700">
              <Clock className="w-8 h-8 text-primary-400 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">Fast Work Execution</h4>
                <p className="text-surface-400 text-sm leading-relaxed">We complete projects on time without delays, respecting your schedule.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl bg-surface-800 border border-surface-700">
              <CheckCircle2 className="w-8 h-8 text-primary-400 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">High-Quality Finishing</h4>
                <p className="text-surface-400 text-sm leading-relaxed">Clean, precise, and premium results ensuring a flawless final look.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl bg-surface-800 border border-surface-700">
              <Target className="w-8 h-8 text-primary-400 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">Affordable Pricing</h4>
                <p className="text-surface-400 text-sm leading-relaxed">Best value for your budget with no hidden costs.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl bg-surface-800 border border-surface-700">
              <ShieldCheck className="w-8 h-8 text-primary-400 shrink-0" />
              <div>
                <h4 className="text-lg font-bold mb-1">Reliable Service</h4>
                <p className="text-surface-400 text-sm leading-relaxed">Transparent and professional approach from start to finish.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. SERVICE AREA & 7. WORK APPROACH */}
      <section className="py-16 bg-surface-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Service Area */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-100 flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-surface-900 mb-4">Service Area</h3>
              <p className="text-lg font-semibold text-surface-700 mb-2">Based in Neemuch</p>
              <p className="text-surface-600">Serving nearby and multiple locations as required.</p>
            </div>

            {/* Work Approach */}
            <div>
              <h3 className="text-2xl font-serif font-bold text-surface-900 mb-6">Our Work Approach</h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-surface-900 mb-1">Understanding Needs</h4>
                    <p className="text-surface-600 text-sm">We carefully listen to your requirements and assess the specific constraints of the site.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-surface-900 mb-1">Suggesting Design</h4>
                    <p className="text-surface-600 text-sm">We recommend optimal, modern designs that align perfectly with your budget and space.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-surface-900 mb-1">Executing with Quality</h4>
                    <p className="text-surface-600 text-sm">Professional installation emphasizing precision, structural safety, and high-end aesthetics.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section id="contact" className="py-20 bg-primary-50">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-surface-900 mb-8">
            Let’s Build Your Dream Interior
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              as="a"
              href="tel:+919876543210"
              size="xl" 
              className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-semibold shadow-md"
              leftIcon={<Phone className="h-5 w-5" />}
            >
              Call Now
            </Button>
            
            <Button 
              as="a"
              href="https://wa.me/919876543210"
              size="xl"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20b858] text-white font-semibold shadow-md"
              leftIcon={<MessageCircle className="h-5 w-5" />}
            >
              WhatsApp
            </Button>
            
            <Button 
              variant="outline" 
              size="xl"
              className="w-full sm:w-auto border-primary-500 text-primary-700 hover:bg-primary-100 bg-white"
            >
              Get Quote
            </Button>
          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}

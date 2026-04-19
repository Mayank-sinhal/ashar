import { useEffect, useState } from 'react';
import { Container, Button, Card, CardBody } from '@/components/ui';
import { 
  Phone, 
  MessageCircle, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  PenTool, 
  ChevronDown, 
  FileText
} from 'lucide-react';

const images = {
  pop: '/images/pop_ceiling_design_1776602315600.png',
  pvc: '/images/pvc_ceiling_design_1776602330340.png',
  wall: '/images/wall_paneling_design_1776602343644.png',
  gypsum: '/images/gypsum_ceiling_design_1776602391925.png',
};

const ServiceBlock = ({ title, description, benefits, bestFor, whyUs, image, reverse }) => (
  <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center py-16 border-b border-slate-100 dark:border-slate-800/60 last:border-0`}>
    <div className="w-full lg:w-1/2">
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group">
        <img 
          src={image} 
          alt={title} 
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" 
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
        <div className="absolute bottom-5 left-6 right-6">
          <h3 className="text-white font-bold text-2xl drop-shadow-md">
            {title}
          </h3>
        </div>
      </div>
    </div>
    
    <div className="w-full lg:w-1/2 space-y-6">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
        {title}
      </h2>
      <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
        {description}
      </p>
      
      <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Key Benefits</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-200 font-medium">
                 <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                 {benefit}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
           <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Best For</h4>
           <p className="text-slate-900 dark:text-white font-medium">{bestFor}</p>
        </div>

        {whyUs && (
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Why Choose Us</h4>
            <ul className="flex flex-col gap-2">
              {whyUs.map((reason, i) => (
                <li key={i} className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 block"></span> {reason}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  </div>
);

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border hover:border-primary-200 dark:hover:border-primary-900/50 border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-colors bg-white dark:bg-slate-900/50">
      <button 
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-lg text-slate-900 dark:text-white pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
      >
        <p className="p-5 pt-0 text-slate-600 dark:text-slate-300 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default function Services() {
  useEffect(() => {
    document.title = "Our Interior Services | High-Quality Ceiling & Paneling";
  }, []);

  const handleCall = () => window.location.href = "tel:+919876543210";
  const handleWhatsApp = () => window.open("https://wa.me/919876543210", "_blank");

  return (
    <main className="w-full flex flex-col min-h-screen bg-white dark:bg-slate-950">
      
      {/* 1. Header & 2. Intro Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl"></div>
        
        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-semibold text-sm mb-6 tracking-wide uppercase">
              Professional Services
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
              Our Interior Services
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-200 mb-4">
              High-quality ceiling and interior solutions for homes and offices.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              We specialize in transforming spaces with elegant designs. With over <strong>10+ years of experience</strong>, we proudly serve Neemuch and surrounding areas ensuring top-notch finishing.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={handleCall} size="lg" className="w-full sm:w-auto flex items-center justify-center px-8 shadow-primary-500/30">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button onClick={handleWhatsApp} variant="outline" size="lg" className="w-full sm:w-auto flex items-center justify-center px-8 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 dark:hover:bg-green-950/30 dark:border-green-500/70 dark:text-green-500">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Main Services Section */}
      <section className="py-20">
        <Container>
          <div className="flex flex-col">
            <ServiceBlock 
              title="POP False Ceiling"
              description="Transform any room with our high-quality Plaster of Paris (POP) false ceilings, designed to provide a smooth, elegant finish while concealing wiring and enhancing room lighting."
              image={images.pop}
              benefits={[
                "Elegant & seamless design",
                "Highly customizable shapes",
                "Extremely durable"
              ]}
              bestFor="Living rooms, bedrooms, and office spaces."
              whyUs={[
                "Superior finishing with zero cracks",
                "Fast & clean execution"
              ]}
              reverse={false}
            />

            <ServiceBlock 
              title="PVC Ceiling"
              description="Modern, hassle-free Polyvinyl Chloride (PVC) ceilings that offer a pristine, wood-like or solid color finish without the maintenance headaches of traditional materials."
              image={images.pvc}
              benefits={[
                "100% Waterproof",
                "Zero & low maintenance",
                "Modern, sleek look"
              ]}
              bestFor="Kitchens, bathrooms, offices, and commercial spaces."
              reverse={true}
            />

            <ServiceBlock 
              title="Wall Paneling"
              description="Upgrade your walls with premium fluted panels and wood-finish paneling. A perfect way to add texture, warmth, and a sophisticated touch to plain interiors."
              image={images.wall}
              benefits={[
                "Premium luxury look",
                "Instantly enhances interiors",
                "Hides wall imperfections"
              ]}
              bestFor="TV walls, office feature walls, and bedroom backdrops."
              reverse={false}
            />

            <ServiceBlock 
              title="Gypsum Ceiling"
              description="A quick, clean, and highly professional false ceiling solution. Gypsum boards provide a flat, continuous surface that is perfect for modern architectural lighting setups."
              image={images.gypsum}
              benefits={[
                "Quick installation process",
                "Excellent sound insulation",
                "Fire-resistant properties"
              ]}
              bestFor="Large commercial spaces, corporate offices, and modern homes."
              reverse={true}
            />
          </div>
        </Container>
      </section>

      {/* 4. Why Our Services Stand Out */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Why Our Services Stand Out</h2>
            <p className="text-slate-600 dark:text-slate-400">We don't just build, we craft experiences that last.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl shadow-slate-200/40 dark:shadow-none bg-white dark:bg-slate-800/60 hover:-translate-y-2 transition-transform duration-300">
              <CardBody className="flex flex-col items-center text-center p-8">
                 <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                    <Clock className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Fast Work Delivery</h3>
                 <p className="text-slate-600 dark:text-slate-400">We respect your time. Projects are completed on strict schedules without compromising structural integrity or aesthetics.</p>
              </CardBody>
            </Card>
            <Card className="border-none shadow-xl shadow-slate-200/40 dark:shadow-none bg-white dark:bg-slate-800/60 hover:-translate-y-2 transition-transform duration-300">
              <CardBody className="flex flex-col items-center text-center p-8">
                 <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">High-Quality Finishing</h3>
                 <p className="text-slate-600 dark:text-slate-400">Attention to detail is our strong suit. Smooth edges, perfect leveling, and a flawless final look guaranteed.</p>
              </CardBody>
            </Card>
            <Card className="border-none shadow-xl shadow-slate-200/40 dark:shadow-none bg-white dark:bg-slate-800/60 hover:-translate-y-2 transition-transform duration-300">
              <CardBody className="flex flex-col items-center text-center p-8">
                 <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Affordable Solutions</h3>
                 <p className="text-slate-600 dark:text-slate-400">Luxury doesn't always have to be expensive. We provide premium work within a budget that works for you.</p>
              </CardBody>
            </Card>
          </div>
        </Container>
      </section>

      {/* 5. Work Process */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Simple Work Process</h2>
            <p className="text-slate-600 dark:text-slate-400">From the first call to the final handover, we make the process smooth and transparent.</p>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting Line Tracker */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              {[
                { icon: Phone, title: "Contact Us", desc: "Share your requirements" },
                { icon: MapPin, title: "Site Visit", desc: "Measurements & assessment" },
                { icon: PenTool, title: "Design Discussion", desc: "Finalize pattern & style" },
                { icon: ShieldCheck, title: "Execution", desc: "Flawless installation" }
              ].map((step, i) => (
                 <div key={i} className="flex flex-col items-center text-center group">
                    <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-900 border-[6px] border-slate-50 dark:border-slate-800 flex items-center justify-center mb-6 shadow-lg shadow-slate-200/50 dark:shadow-none group-hover:border-primary-100 dark:group-hover:border-primary-900/50 group-hover:-translate-y-2 transition-all duration-300">
                      <step.icon className="w-8 h-8 text-slate-400 dark:text-slate-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      <span className="text-primary-500 mr-2">{i+1}.</span>{step.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 font-medium">{step.desc}</p>
                 </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-24 relative overflow-hidden bg-slate-900 dark:bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 to-slate-900 z-0"></div>
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-[100px] z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] z-0"></div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 drop-shadow-sm">
              Get the Perfect Interior for Your Space
            </h2>
            <p className="text-xl text-primary-100 mb-10 font-medium">
              Contact us today for quick response and expert consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={handleCall} size="lg" className="w-full sm:w-auto text-lg px-8 py-4 bg-white text-slate-900 hover:bg-slate-100 shadow-xl">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button onClick={handleWhatsApp} size="lg" className="w-full sm:w-auto text-lg px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl border-none">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-4 border-slate-600 text-white hover:bg-slate-800">
                <FileText className="w-5 h-5 mr-2" />
                Get Quote
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
             <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
             <p className="text-slate-600 dark:text-slate-400">Everything you need to know about our services.</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            <FaqItem 
              question="How much time does ceiling work take?"
              answer="Turnaround time depends strictly on the size of the room and the complexity of the design. A standard master bedroom POP ceiling typically takes 3 to 5 days from framing to final plastering."
            />
            <FaqItem 
              question="Do you provide custom designs?"
              answer="Yes, absolutely! We bring your ideas to life. Whether you have a reference image from Pinterest or a sketch, we can execute deeply customized shapes and layouts."
            />
            <FaqItem 
              question="Do you work outside Neemuch?"
              answer="Yes, we serve Neemuch and the surrounding areas within a reasonable radius. Please call us to confirm if we operate in your specific region."
            />
            <FaqItem 
              question="How can I get a quotation?"
              answer="Getting a quote is easy. We will visit your site, take precise measurements, discuss the materials (like normal PVC vs heavy PVC), and provide you with an exact estimate."
            />
          </div>
        </Container>
      </section>

    </main>
  );
}

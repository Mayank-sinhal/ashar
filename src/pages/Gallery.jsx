import { useState, useEffect } from 'react'
import { Phone, MessageCircle, X, ChevronRight, CheckCircle2, ChevronLeft } from 'lucide-react'
import { Container, Button, Card, CardBody } from '@/components/ui'
import PageWrapper from '@/components/layout/PageWrapper'
import { FloatingCTAs } from '@/components/shared/FloatingCTAs'

const categories = ["All", "POP Ceiling", "PVC Ceiling", "Wall Paneling", "Gypsum Work"]

const projects = [
  {
    id: 1,
    title: "Modern Living Room Ceiling",
    type: "POP Ceiling",
    location: "Neemuch",
    description: "POP ceiling with LED design for 2BHK living room",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Office PVC Paneling",
    type: "PVC Ceiling",
    location: "Mandsaur",
    description: "Moisture-resistant PVC panels for commercial office space",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Bedroom Accent Wall",
    type: "Wall Paneling",
    location: "Neemuch",
    description: "Louvers and charcoal paneling for master bedroom",
    img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Designer Gypsum Room",
    type: "Gypsum Work",
    location: "Nimbahera",
    description: "Seamless gypsum ceiling with cove lighting",
    img: "https://images.unsplash.com/photo-1620803588926-e17504e0e478?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Minimalist Lounge",
    type: "POP Ceiling",
    location: "Neemuch",
    description: "Clean simple lines for modern aesthetic",
    img: "https://images.unsplash.com/photo-1502005097973-156150afbb3d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "TV Unit Paneling",
    type: "Wall Paneling",
    location: "Mandsaur",
    description: "Wooden textured PVC fluted panels for TV background",
    img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800",
  }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All")
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.type === filter)

  // Disable scrolling when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto' }
  }, [lightboxIndex]);

  const nextImage = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1))
  }

  const prevImage = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1))
  }

  const scrollToQuote = () => {
    document.getElementById('gallery-cta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageWrapper className="bg-surface-50 pt-24 pb-12">
      <FloatingCTAs />

      {/* 1. PAGE HEADER */}
      <section className="relative overflow-hidden bg-primary-950 py-16 text-center shadow-xl">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1600" 
            alt="Gallery Header" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        <Container className="relative z-10 flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 animate-slide-up">
            Our Work Gallery
          </h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-xl mb-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Explore our completed interior and ceiling projects
          </p>
          <Button 
            onClick={scrollToQuote}
            className="bg-primary-500 hover:bg-primary-600 text-white animate-slide-up"
            style={{ animationDelay: '200ms' }}
          >
            Get Quote
          </Button>
        </Container>
      </section>

      {/* 2. INTRO TEXT */}
      <section className="py-8 bg-surface-50 border-b border-surface-200">
        <Container>
          <p className="text-center text-surface-600 max-w-2xl mx-auto leading-relaxed md:text-lg">
            Here are some of our recent POP, PVC, and wall paneling projects completed for homes and offices.
          </p>
        </Container>
      </section>

      {/* 3. CATEGORY FILTER */}
      <section className="py-8 sticky top-[72px] bg-surface-50/90 backdrop-blur-md z-30 border-b border-surface-200">
        <Container>
          <div className="flex overflow-x-auto pb-2 scrollbar-none gap-3 items-center md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' 
                    : 'bg-white text-surface-600 hover:bg-surface-100 border border-surface-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. GALLERY GRID */}
      <section className="py-12 md:py-20 min-h-[500px]">
        <Container>
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {filteredProjects.map((project, index) => (
                <div 
                  key={project.id} 
                  className="group cursor-pointer rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-100 overflow-hidden flex flex-col"
                  onClick={() => setLightboxIndex(index)}
                >
                  <div className="relative aspect-[4/5] sm:aspect-square overflow-hidden bg-surface-100">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                       <span className="text-white text-sm font-medium bg-primary-600/90 backdrop-blur-sm px-3 py-1 rounded-full">
                         View Full
                       </span>
                    </div>
                    {/* Work Type Badge - Mobile Optimized */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-lg text-xs font-bold text-surface-800 shadow-sm">
                      {project.type}
                    </div>
                  </div>
                  <div className="p-3 sm:p-5 flex-1 flex flex-col">
                    <h3 className="font-serif font-bold text-surface-900 text-sm sm:text-lg mb-1 leading-tight line-clamp-1">
                      {project.title}
                    </h3>
                    {project.location && (
                      <p className="text-xs sm:text-sm text-surface-400 mb-2 font-medium flex items-center">
                        📍 {project.location}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-surface-600 line-clamp-2 mt-auto leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-20 bg-white rounded-2xl border border-surface-200">
               <p className="text-surface-500 text-lg">No projects found for this category.</p>
               <Button variant="outline" className="mt-4" onClick={() => setFilter("All")}>Clear Filter</Button>
             </div>
          )}
        </Container>
      </section>

      {/* 5. BEFORE / AFTER SECTION */}
      <section className="py-16 md:py-24 bg-surface-950 text-white relative overflow-hidden">
        <Container>
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Real Transformations</h2>
            <p className="text-surface-400 max-w-2xl mx-auto">See the difference our premium materials and expert craftsmanship can make in your space.</p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 rounded-2xl p-4 md:p-8 bg-surface-900 border border-surface-800">
            {/* Before */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] group">
               <img 
                 src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
                 alt="Room Before"
                 className="w-full h-full object-cover filter grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
               />
               <div className="absolute top-4 left-4 bg-surface-900 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-lg border border-surface-700">
                 Before
               </div>
            </div>
            {/* After */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] ring-4 ring-primary-500/50 shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
                 alt="Room After POP Ceiling"
                 className="w-full h-full object-cover"
               />
               <div className="absolute top-4 left-4 bg-primary-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-lg">
                 After
               </div>
               <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur text-surface-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                 <CheckCircle2 className="w-3 h-3 text-primary-600" /> Finished Work
               </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. TRUST LINE */}
      <section className="bg-primary-600 text-white py-6">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <CheckCircle2 className="w-6 h-6 shrink-0 text-primary-200" />
            <span className="text-lg md:text-xl font-medium tracking-tight">
              500+ projects successfully completed across multiple locations
            </span>
          </div>
        </Container>
      </section>

      {/* 7. CTA SECTION */}
      <section id="gallery-cta" className="py-20 md:py-28 bg-white">
        <Container className="text-center max-w-3xl">
          <div className="inline-block p-4 rounded-2xl bg-primary-50 mb-6">
            <MessageCircle className="w-8 h-8 text-primary-500" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-surface-900 leading-tight mb-8">
            Like What You See?<br/> Let’s Create Yours.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
                as="a"
                href="tel:+919876543210"
                size="xl" 
                className="w-full sm:w-auto bg-surface-900 hover:bg-surface-800 text-white font-semibold"
                leftIcon={<Phone className="h-5 w-5" />}
              >
                Call Now
              </Button>
              <Button 
                as="a"
                href="https://wa.me/919876543210"
                size="xl"
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20b858] text-white font-semibold shadow-lg shadow-[#25D366]/20"
                leftIcon={<MessageCircle className="h-5 w-5" />}
              >
                WhatsApp Us
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="w-full sm:w-auto border-primary-500 text-primary-700 hover:bg-primary-50 font-semibold"
              >
                Get Quote
              </Button>
          </div>
        </Container>
      </section>

      {/* 8. LIGHTBOX FEATURE */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-surface-950/95 backdrop-blur-lg touch-none"
             onClick={() => setLightboxIndex(null)}>
          <button 
            className="absolute top-4 right-4 md:top-8 md:right-8 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-8 h-8" />
          </button>

          {filteredProjects.length > 1 && (
            <button 
              className="absolute left-2 md:left-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-md"
              onClick={prevImage}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
          )}

          <div 
            className="relative w-full max-w-5xl max-h-[85vh] px-4 flex flex-col items-center justify-center animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={filteredProjects[lightboxIndex].img} 
              alt={filteredProjects[lightboxIndex].title} 
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl select-none" 
            />
            <div className="mt-4 md:mt-6 text-center w-full max-w-2xl bg-surface-900/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <h3 className="text-white text-xl md:text-2xl font-serif font-bold mb-1">
                {filteredProjects[lightboxIndex].title}
              </h3>
              <p className="text-primary-300 text-sm md:text-base font-medium">
                {filteredProjects[lightboxIndex].type}
                {filteredProjects[lightboxIndex].location && ` • ${filteredProjects[lightboxIndex].location}`}
              </p>
            </div>
          </div>

          {filteredProjects.length > 1 && (
            <button 
              className="absolute right-2 md:right-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-md"
              onClick={nextImage}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          )}
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm font-medium tracking-widest hidden md:block">
             {lightboxIndex + 1} / {filteredProjects.length}
          </div>
        </div>
      )}

    </PageWrapper>
  )
}

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Camera, Heart, Image as ImageIcon, Video, X, ChevronLeft, ChevronRight, Aperture, Film, Monitor } from 'lucide-react';
import { gsap } from 'gsap';

const allServicesData = [
  { id: 1, title: "Passport & Visa Photos", desc: "Instant. Compliant. Perfect.", icon: Camera, image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-4", steps: ["Visit our studio – no appointment needed.", "We guide you on posing based on specific visa/passport rules.", "Wait 5 minutes and walk out with your physical prints."] },
  { id: 2, title: "Wedding Photography", desc: "Your Forever Moments.", icon: Heart, image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-8", steps: ["Message us to check availability for your wedding dates.", "We discuss your theme, budget, and specific needs.", "Our team arrives early on the big day to capture every magical moment."] },
  { id: 3, title: "Photo Framing & Printing", desc: "Preserve What Matters.", icon: ImageIcon, image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-8", steps: ["Send your digital photos via WhatsApp or bring a pen drive.", "Choose from our wide variety of premium wooden and metal frames.", "We print, mount, and carefully pack your frame ready for pickup."] },
  { id: 4, title: "Video Services", desc: "Stories, Told Beautifully.", icon: Video, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-4", steps: ["Tell us what kind of event you want filmed.", "We shoot the event using professional HD cameras and gimbals.", "We edit the footage and deliver a finalized cinematic video."] },
  { id: 5, title: "Pre-Wedding Shoots", desc: "Cinematic love stories.", icon: Aperture, image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-8", steps: ["Consult with us to pick the perfect outdoor or indoor location.", "We spend the day photographing your candid moments and planned poses.", "You receive a beautifully retouched digital album of your love story."] },
  { id: 6, title: "Event Coverage", desc: "Corporate to casual.", icon: Film, image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12 md:col-span-6 lg:col-span-4", steps: ["Let us know the details: time, location, and type of event.", "Our photographers blend in to capture speeches, guests, and details.", "Get a quick turnaround on your event photo gallery."] },
  { id: 7, title: "Digital Post-Processing", desc: "Vibrant edits & retouching.", icon: Monitor, image: "https://images.unsplash.com/photo-1621609764180-2ca554a9d6f2?q=80&w=800&auto=format&fit=crop", colSpan: "col-span-12", steps: ["Send us your raw or old/damaged photographs.", "Our experts use advanced tools to color-correct, restore, or enhance them.", "We deliver stunning final images digitally or printed."] }
];

const ServiceCard = ({ service, onClick }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');

  const onMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  }, []);

  const onMouseLeave = useCallback(() => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  }, []);

  const Icon = service.icon;

  return (
    <div 
      ref={cardRef}
      className={`service-card ${service.colSpan} glass-card-gold border-left-gold overflow-hidden group cursor-pointer h-[350px] opacity-0 hover-shutter`}
      onClick={() => {
        window.dispatchEvent(new CustomEvent('open-service-modal', {
          detail: { title: service.title, steps: service.steps }
        }));
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ transform, transition: transform === 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)' ? 'transform 0.5s ease-out' : 'transform 0.1s ease-out', transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 z-0">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
          style={{ transform: 'translateZ(-50px)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-deep-blue/80 to-transparent"></div>
      </div>
      <div className="relative z-10 h-full flex flex-col justify-end p-8" style={{ transform: 'translateZ(30px)' }}>
        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-6 backdrop-blur-sm border border-gold/30 text-gold group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(201,168,76,0.3)]">
          <Icon size={24} />
        </div>
        <h3 className="text-2xl font-display font-medium text-white mb-2">{service.title}</h3>
        <p className="font-body text-gold-light group-hover:text-white transition-colors duration-300">{service.desc}</p>
      </div>
    </div>
  );
};

export default function Services() {
  const containerRef = useRef(null);
  const [activeImg, setActiveImg] = useState(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(allServicesData.length / itemsPerPage);
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentServices = allServicesData.slice(startIndex, startIndex + itemsPerPage);

  const triggerReveal = () => {
    requestAnimationFrame(() => {
      const cards = gsap.utils.toArray('.service-card', containerRef.current);
      gsap.fromTo(cards, 
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "expo.out", overwrite: true }
      );
    });
  };

  useEffect(() => {
    // Initial reveal via observer since ScrollTrigger might be tricky with React state replacing DOM
    const observer = new IntersectionObserver((entries) => {
      if(entries[0].isIntersecting) {
        triggerReveal();
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    
    if(containerRef.current) observer.observe(containerRef.current);
    
    return () => observer.disconnect();
  }, []);

  // When page changes, re-trigger animation
  useEffect(() => {
    triggerReveal();
  }, [currentPage]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <section className="py-32 px-4 relative z-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <div className="services-header text-center mb-20 opacity-0 relative animate-[fadeInUp_1s_ease_forwards]">
          <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-6">The Showcase</h2>
          <div className="w-24 h-[2px] bg-gold mx-auto mb-6"></div>
          <p className="text-lg font-body text-muted max-w-2xl mx-auto">Discover our signature photography services, capturing life's most vivid moments with precision and elegance.</p>
        </div>

        <div className="grid grid-cols-12 gap-6 min-h-[750px] align-start content-start">
          {currentServices.map((service) => (
            <ServiceCard key={service.id} service={service} onClick={setActiveImg} />
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <button 
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            class="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-gold hover:text-gold transition-colors interactive"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToPage(idx + 1)}
                class={`w-10 h-10 rounded-full font-body font-medium transition-all interactive ${currentPage === idx + 1 ? 'bg-gold text-deep-blue' : 'bg-transparent text-white hover:bg-white/10'}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button 
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            class="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-gold hover:text-gold transition-colors interactive"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {activeImg && (
        <div 
          className="fixed inset-0 z-[10000] bg-deep-blue/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setActiveImg(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white/70 hover:text-white interactive"
            onClick={(e) => { e.stopPropagation(); setActiveImg(null); }}
          >
            <X size={32} />
          </button>
          <img 
            src={activeImg} 
            alt="Preview" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl border border-white/10 animate-[zoomIn_0.3s_ease_out]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

import { motion } from 'motion/react';
import React from 'react';

const destinations = [
  { city: 'Tokyo', desc: 'The Neon Metropolis', detail: 'Experience the cutting-edge technology and vibrant pop culture.', image: 'https://i.pinimg.com/736x/cc/2a/49/cc2a4986cc8e45a854da141385045ee4.jpg' },
  { city: 'Hakone', desc: 'Hot Springs & Views', detail: 'Relax in natural hot springs with views of Mount Fuji.', image: 'https://i.pinimg.com/736x/47/08/72/470872f3d3902522432439b9b22aa984.jpg' },
  { city: 'Kyoto', desc: 'Temples & Traditions', detail: 'Immerse yourself in Japan\'s rich history and traditional culture.', image: 'https://i1-c.pinimg.com/736x/84/37/58/843758e986c6fa50c64e344f746ad180.jpg' },
  { city: 'Osaka', desc: 'The Kitchen of Japan', detail: 'Indulge in incredible street food and vibrant nightlife.', image: 'https://i1-c.pinimg.com/1200x/d2/bb/45/d2bb459e93434a032d88685f12f12cfe.jpg' },
  { city: 'Nara', desc: 'Nature & History', detail: 'Encounter friendly deer and monumental ancient temples.', image: 'https://i.pinimg.com/736x/9e/35/16/9e351627d08f2468167f22a2310129a8.jpg' },
  { city: 'Hiroshima', desc: 'Peace & Resilience', detail: 'A city of eternal peace, history, and stunning coastal beauty.', image: 'https://i1-c.pinimg.com/1200x/d1/f1/2d/d1f12d7d7a412067c369aac17c43772d.jpg' }
];

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-24 md:py-32 flex flex-col items-center border-t border-white/5 overflow-hidden">
      {/* Glassy Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1493976040375-301f4d7be0e9?q=80&w=2400" 
          alt="Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[#15181e]/60 backdrop-blur-3xl" />
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#050505] to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333333%); }
        }
      `}</style>
      <div className="relative z-10 flex flex-col items-center text-center mb-12 md:mb-16 px-6">
        <span className="font-sans text-[9px] md:text-[10px] text-kimono-white/60 tracking-[0.3em] uppercase mb-4 mt-8">
          Experience unforgettable emotions
        </span>
        <h2 className="font-sans font-bold text-2xl md:text-3xl lg:text-4xl text-kimono-white tracking-[0.1em] uppercase">
          10-Day Itinerary
        </h2>
      </div>

      <div className="relative z-10 w-full px-0">
        <div 
          className="flex overflow-visible pb-8"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' }}
        >
          <div 
             className="flex items-center w-max"
             style={{ animation: 'marquee 45s linear infinite' }}
             onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
             onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
          >
            {[0, 1, 2].map((setIndex) => (
              <div key={setIndex} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                {destinations.map((dest, i) => (
                  <motion.div 
                    key={`${setIndex}-${i}`}
                    className="relative min-w-[280px] w-[280px] md:min-w-[300px] md:w-[300px] lg:min-w-[320px] lg:w-[320px] h-[400px] md:h-[480px] rounded-2xl overflow-hidden group cursor-pointer shrink-0"
                  >
                    {/* Image */}
                    <img 
                      src={dest.image} 
                      alt={dest.city}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                    />
                    
                    {/* Dark overlay that brightens on hover */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700" />

                    {/* Glassy content box at bottom */}
                    <div className="absolute bottom-4 left-4 right-4 p-6 flex flex-col items-center text-center translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                      <span className="font-sans font-bold text-lg md:text-xl text-kimono-white tracking-[0.15em] uppercase mb-1">
                         Tour №{i + 1}
                      </span>
                      <span className="font-sans text-[10px] md:text-xs text-kimono-white/90 tracking-[0.2em] uppercase drop-shadow-md">
                         {dest.city}
                      </span>
                      
                      {/* Extra content revealed on hover */}
                      <div className="h-0 opacity-0 group-hover:h-[60px] group-hover:opacity-100 mt-0 group-hover:mt-3 transition-all duration-500 ease-out flex items-center justify-center">
                          <p className="font-sans text-[11px] md:text-xs text-kimono-white/90 leading-relaxed font-medium">
                              {dest.detail}
                          </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
        
        {/* Scroll structural decoration */}
        <div className="w-full flex justify-center items-center gap-4 mt-2 mb-8 relative z-10">
            <div className="h-[2px] w-8 bg-white/10 rounded-full" />
            <div className="h-[2px] w-16 bg-white/30 rounded-full" />
            <div className="h-[2px] w-8 bg-white/10 rounded-full" />
        </div>
      </div>
    </section>
  );
}

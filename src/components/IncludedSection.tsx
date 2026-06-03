import { Users, Plane, Car, Hotel } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

const includedItems = [
  {
    icon: Users,
    title: 'Guides',
    description: '2 awesome guides who know everything about Japan!'
  },
  {
    icon: Plane,
    title: 'Flights',
    description: 'Routes:\nMoscow — Osaka\nTokyo — Moscow'
  },
  {
    icon: Car,
    title: 'Transfers',
    description: 'From the airport to the hotels'
  },
  {
    icon: Hotel,
    title: 'Hotels',
    description: 'Comfortable accommodation\n2 people per room (breakfasts included)'
  }
];

export function IncludedSection() {
  return (
    <section id="included" className="w-full bg-mist-black py-32 px-8 md:px-12 lg:px-24 z-20 relative">
      
      {/* Header */}
      <div className="flex items-center mb-24 max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-display tracking-tight text-mountain-cream uppercase pr-8">
          What's Included
        </h2>
        <div className="flex-1 h-[1px] bg-kimono-white/10" />
      </div>

      {/* Bento Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {includedItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover="hover"
              className="glass-panel rounded-3xl p-8 relative overflow-hidden group interactive cursor-pointer"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-lime-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-12">
                  <motion.div
                    variants={{
                      hover: { scale: 1.1, color: '#D4F87A' }
                    }}
                    transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
                    className="text-kimono-white/60 group-hover:text-lime-accent transition-colors duration-300"
                  >
                    <Icon strokeWidth={1.5} className="w-6 h-6" />
                  </motion.div>
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-kimono-white/60 group-hover:text-kimono-white transition-colors duration-300">
                    {item.title}
                  </span>
                </div>
                
                <p className="font-sans text-kimono-white/80 leading-relaxed mt-auto whitespace-pre-line text-sm md:text-base">
                  {item.description}
                </p>
              </div>

              {/* Hover Border Glow */}
              <div className="absolute inset-0 border border-lime-accent/0 rounded-3xl group-hover:border-lime-accent/50 transition-colors duration-500 pointer-events-none" />
              
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

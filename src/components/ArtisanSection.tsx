import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const pathways = [
  {
    id: "01",
    title: "The Way of Tea",
    tag: "CHADO",
    desc: "A ceremonial presentation of matcha, emphasizing harmony, respect, and tranquility.",
    image:
      "https://i1-c.pinimg.com/736x/79/6a/73/796a73685785c13de7eaf28d39f1f654.jpg",
  },
  {
    id: "02",
    title: "Culinary Mastery",
    tag: "KAISEKI",
    desc: "A traditional multi-course dinner balancing taste, texture, and appearance.",
    image:
      "https://i.pinimg.com/736x/20/87/8b/20878bbf1d7f1a16dcb527ae94aa2458.jpg",
  },
  {
    id: "03",
    title: "Art of the Blade",
    tag: "KATANA",
    desc: "The traditional forging of Japanese swords, balancing sharpness with breathtaking beauty.",
    image:
      "https://i.pinimg.com/736x/9b/05/21/9b052108d84791bf8a6e6d91c07d3a4c.jpg",
  },
  {
    id: "04",
    title: "Floral Arrangement",
    tag: "IKEBANA",
    desc: "The ancient Japanese art of flower arrangement, emphasizing shape, line, and form.",
    image:
      "https://i1-c.pinimg.com/736x/9a/d7/d6/9ad7d6759cbe67d34259af8ae0ce41f9.jpg",
  },
];

export function ArtisanSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full bg-[#0a0a0a] border-t border-white/5 flex flex-col lg:flex-row min-h-screen">
      {/* Left Content Area */}
      <div className="w-full lg:w-[55%] flex flex-col py-20 px-6 md:px-16 lg:px-24">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-20">
          <div className="w-8 h-[1px] bg-lime-accent opacity-50" />
          <h2 className="font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-kimono-white/70">
            Artisan Pathways
          </h2>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col border-t border-white/10">
          {pathways.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={item.id}
                className="relative border-b border-white/10 relative group"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                {/* Highlight Background on Hover/Active */}
                <div
                  className={`absolute inset-0 bg-white/[0.04] rounded-sm transition-all duration-300 pointer-events-none ${isActive ? "opacity-100 border border-white/10" : "opacity-0 border border-transparent"}`}
                />

                <div className="relative z-10 px-4 md:px-8 py-8 md:py-10 cursor-pointer">
                  {/* Title & Number */}
                  <div className="flex items-start gap-8 md:gap-12">
                    <span
                      className={`font-mono text-xs mt-2 transition-colors duration-300 ${isActive ? "text-lime-accent" : "text-kimono-white/30"}`}
                    >
                      {item.id}
                    </span>
                    <h3
                      className={`font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight transition-colors duration-300 ${isActive ? "text-kimono-white" : "text-kimono-white/50 group-hover:text-kimono-white/80"}`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-[3.5rem] md:pl-[4.5rem] pt-8">
                          <div className="w-full h-[240px] md:h-[300px] lg:hidden mb-8 overflow-hidden rounded-[4px] border border-white/10 relative group/img">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover/img:scale-110" />
                            <div className="absolute inset-0 bg-black/20" />
                          </div>

                          <button className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-kimono-white hover:text-lime-accent transition-colors group/btn">
                            Explore Discipline
                            <ArrowUpRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Image Area */}
      <div className="hidden lg:block w-full lg:w-[45%] h-[60vh] lg:h-[100vh] relative lg:sticky lg:top-0 overflow-hidden bg-[#111]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 origin-center"
          >
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img
              src={pathways[activeIndex].image}
              alt={pathways[activeIndex].title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

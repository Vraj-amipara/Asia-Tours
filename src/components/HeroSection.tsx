import { Instagram, Facebook, Send } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";

const cards = [
  {
    text: "3 cities\nin Japan",
    video:
      "https://i1-c.pinimg.com/736x/53/55/8c/53558cee197f569323d8ed54f6d61aba.jpg",
  },
  {
    text: "10 days",
    video:
      "https://i1-c.pinimg.com/1200x/79/bc/57/79bc57f03ec7e12527f11cd401dbf815.jpg",
  },
  {
    text: "gigabytes\nof photos",
    video:
      "https://i.pinimg.com/736x/ea/b2/71/eab271754e50e46fdd6fade617c06536.jpg",
  },
  {
    text: "eat ramen",
    video:
      "https://i1-c.pinimg.com/1200x/83/79/bb/8379bbbdb6cc01ed3d29652f8bae8ed9.jpg",
  },
  {
    text: "enjoy\nthe vibe",
    video:
      "https://i.pinimg.com/736x/e1/8c/a9/e18ca95c2da04af16af6a126c0033b19.jpg",
  },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mountainY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const cardStripX = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] md:h-[80vh] lg:h-[100vh] min-h-[600px] md:min-h-[800px] w-full overflow-hidden bg-mist-black"
    >
      {/* 1. Background Plane: Mountains Base */}
      <motion.div
        className="absolute inset-0 z-0 origin-bottom bg-mist-black"
        style={{ y: mountainY, willChange: "transform" }}
      >
        <img
          src="https://i1-c.pinimg.com/1200x/89/f7/e4/89f7e47a9e3b079f26245d6967d63e54.jpg"
          alt="Misty Japanese mountains base"
          className="w-full h-full object-cover object-center opacity-60 contrast-[1.1] saturate-[0.8]"
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* 2. Mid-ground Plane: JAPAN Typography */}
      <motion.div
        className="absolute inset-x-0 top-[15%] md:top-[10%] flex items-center justify-center pointer-events-none z-10 pb-20 overflow-hidden"
        style={{ y: textY, willChange: "transform" }}
      >
        <h1 className="text-[35vw] md:text-[25vw] lg:text-[25vw] leading-none font-display text-white/50 tracking-tighter mix-blend-screen whitespace-nowrap drop-shadow-2xl">
          JAPAN
        </h1>
      </motion.div>

      {/* 3. Foreground Plane: Mountains Masked */}
      <motion.div
        className="absolute inset-0 z-20 origin-bottom pointer-events-none"
        style={{ y: mountainY, willChange: "transform" }}
      >
        <img
          src="https://i1-c.pinimg.com/1200x/89/f7/e4/89f7e47a9e3b079f26245d6967d63e54.jpg"
          alt="Misty Japanese mountains masked"
          className="w-full h-full object-cover object-center opacity-30 contrast-[1.1] saturate-[0.8]"
        />
        {/* Dark overlay for base */}
        <div className="absolute inset-0 bg-gradient-to-t from-mist-black via-mist-black/70 to-transparent" />
      </motion.div>

      {/* Foreground Container (z-30) */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        
        {/* Social Icons Right Edge */}
        <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-6 pointer-events-auto">
          {[Instagram, Facebook, Send].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="text-kimono-white/40 hover:text-white transition-colors duration-300 interactive"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        {/* Polaroid Strip */}
        <div className="absolute bottom-6 md:bottom-12 left-0 w-full overflow-hidden pointer-events-auto z-30">
          <motion.div
            className="flex gap-4 md:gap-6 px-4 md:px-12 w-max"
            style={{ x: cardStripX, willChange: "transform" }}
          >
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className="relative w-[35vw] sm:w-[28vw] md:w-[22vw] lg:w-[16vw] max-w-[140px] md:max-w-[160px] lg:max-w-[200px] flex flex-col p-2 md:p-3 pb-4 md:pb-6 rounded-lg shadow-xl group interactive flex-shrink-0 cursor-pointer bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 transition-colors duration-300"
                whileHover={{ y: -4 }}
              >
                <div className="relative w-full aspect-square mb-2 md:mb-3 overflow-hidden rounded-[2px] bg-[#2a2420]">
                  <img
                    src={card.video}
                    alt={card.text}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500 z-0 sepia-[.4] contrast-[1.1] saturate-[0.6] brightness-90 group-hover:sepia-0 group-hover:saturate-100 group-hover:contrast-100 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)] z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
                </div>
                <div className="px-1 text-white font-sans text-[10px] md:text-xs leading-snug whitespace-pre-line font-medium z-20">
                  {card.text}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

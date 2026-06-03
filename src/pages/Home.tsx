import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValueEvent, useMotionValue, useAnimationFrame } from "motion/react";
import { ArrowRight, Compass, MapPin, Play, Globe } from "lucide-react";

const CurvedGallerySection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Animate the "curve" intensity based on scroll
    // The items will start flat and then spread out into a curve as you scroll
    const rotate1 = useTransform(scrollYProgress, [0, 0.5, 1], [0, 35, 35]);
    const rotate2 = useTransform(scrollYProgress, [0, 0.5, 1], [0, 20, 20]);
    const rotate3 = useTransform(scrollYProgress, [0, 0.5, 1], [0, 5, 5]);
    
    const rotate4 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -5, -5]);
    const rotate5 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -20, -20]);
    const rotate6 = useTransform(scrollYProgress, [0, 0.5, 1], [0, -35, -35]);

    const zOuter = useTransform(scrollYProgress, [0, 0.5, 1], [0, 200, 200]);
    const zMid = useTransform(scrollYProgress, [0, 0.5, 1], [0, 100, 100]);
    const zCenter = useTransform(scrollYProgress, [0, 0.5, 1], [0, -50, -50]);

    const images = [
        "https://images.unsplash.com/photo-1542051812871-750814d4d50e?q=80&w=600",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600",
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600",
        "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?q=80&w=600",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=600",
        "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=600"
    ];

    return (
        <section ref={containerRef} className="py-24 lg:py-32 bg-[#020202] relative overflow-hidden flex flex-col items-center">
            {/* Header */}
            <div className="text-center mb-16 md:mb-24 relative z-10 px-6">
                <span className="font-sans text-[12px] md:text-sm text-[#d8cdb4] font-medium tracking-wide mb-3 block">
                    Behind the Destinations
                </span>
                <h2 className="text-3xl md:text-5xl lg:text-5xl font-sans font-semibold text-white mb-6">
                    Curious What Else We've <br /> Curated?
                </h2>
            </div>

            {/* Curved Gallery */}
            <div className="w-[180%] md:w-[120%] lg:w-[110%] max-w-[2000px] flex justify-center items-center gap-2 md:gap-4 px-4 h-[30vh] md:h-[40vh] min-h-[300px]" style={{ perspective: '1000px' }}>
                <motion.div 
                    style={{ rotateY: rotate1, z: zOuter }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[0]} className="w-full h-full object-cover filter brightness-75 hover:brightness-110 transition-all duration-500" />
                </motion.div>
                <motion.div 
                    style={{ rotateY: rotate2, z: zMid }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[1]} className="w-full h-full object-cover filter brightness-90 hover:brightness-110 transition-all duration-500" />
                </motion.div>
                <motion.div 
                    style={{ rotateY: rotate3, z: zCenter }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[2]} className="w-full h-full object-cover filter brightness-100 hover:brightness-110 transition-all duration-500" />
                </motion.div>
                <motion.div 
                    style={{ rotateY: rotate4, z: zCenter }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[3]} className="w-full h-full object-cover filter brightness-100 hover:brightness-110 transition-all duration-500" />
                </motion.div>
                <motion.div 
                    style={{ rotateY: rotate5, z: zMid }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[4]} className="w-full h-full object-cover filter brightness-90 hover:brightness-110 transition-all duration-500" />
                </motion.div>
                <motion.div 
                    style={{ rotateY: rotate6, z: zOuter }} 
                    className="w-[16%] h-full rounded-xl overflow-hidden shadow-2xl relative border border-white/10 shrink-0"
                >
                    <img src={images[5]} className="w-full h-full object-cover filter brightness-75 hover:brightness-110 transition-all duration-500" />
                </motion.div>
            </div>

            {/* Steps below */}
            <div className="w-full max-w-4xl mx-auto px-6 grid grid-cols-2 md:flex justify-between gap-8 md:gap-4 mt-16 md:mt-24 text-center">
                <div className="flex flex-col items-center">
                    <span className="text-[#d8cdb4] font-sans font-semibold text-sm mb-2">#01</span>
                    <span className="text-white/80 text-xs md:text-sm font-light">Custom Itineraries</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[#d8cdb4] font-sans font-semibold text-sm mb-2">#02</span>
                    <span className="text-white/80 text-xs md:text-sm font-light">Private Guides</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[#d8cdb4] font-sans font-semibold text-sm mb-2">#03</span>
                    <span className="text-white/80 text-xs md:text-sm font-light">Luxury Stays</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[#d8cdb4] font-sans font-semibold text-sm mb-2">#04</span>
                    <span className="text-white/80 text-xs md:text-sm font-light">Ongoing Support</span>
                </div>
            </div>
        </section>
    );
};

const slides = [
  {
    title: "WILD RIVERS",
    subtitle: "VIDEOGRAPHY / NATURE",
    image: "https://i.pinimg.com/originals/8a/21/2c/8a212cfbfb4c3552283deb1357531b86.gif"//japan
  },
  {
    title: "URBAN NIGHTS",
    subtitle: "PHOTOGRAPHY / STREET",
    image: "https://i.pinimg.com/originals/91/48/d8/9148d847bd4f9fd8a6d445b152d50217.gif"
  },
  {
    title: "MOUNTAIN PEAKS",
    subtitle: "EXPEDITION / EDITING",
    image: "https://i.pinimg.com/originals/a8/0a/d6/a80ad6b1589c0feb83985129856e83ab.gif"
  },
  {
    title: "SAND DUNES",
    subtitle: "CINEMATOGRAPHY / DESERT",
    image: "https://i.pinimg.com/originals/53/70/e0/5370e0baad6b2054c650d13740026664.gif"
  },
  {
    title: "OCEAN WAVES",
    subtitle: "AERIAL / DRONE",
    image: "https://i.pinimg.com/originals/3e/8c/38/3e8c38400eb813d3648aef958a8ce589.gif"
  },
  {
    title: "FOREST TRAILS",
    subtitle: "NATURE / LIGHTING",
    image: "https://i.pinimg.com/originals/39/95/b0/3995b0a6fdd54d1047fb505a280bb910.gif"
  },
  {
    title: "CANYON DEPTHS",
    subtitle: "EXPLORATION / RAW",
    image: "https://i.pinimg.com/1200x/e5/63/63/e56363b22e7a5dc7f67ca0bb0628d4f1.jpg"
  },
  {
    title: "STARRY SKIES",
    subtitle: "ASTROPHOTOGRAPHY / TIMELAPSE",
    image: "https://i.pinimg.com/1200x/47/38/db/4738dbf78874192b8e38d5eadf13717f.jpg"
  }
];

export function CircularSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 15,
    mass: 0.8
  });

  // Spin 1.5 times (540 degrees) over the scroll height
  const rawRotation = useTransform(smoothProgress, [0, 1], [0, -540]);

  // Automatic infinite rotation
  const autoRotation = useMotionValue(0);
  useAnimationFrame((t, delta) => {
    if (!isHovered) {
      // Rotating roughly 5 degrees per second (0.005 * 1000)
      autoRotation.set(autoRotation.get() - (delta * 0.005));
    }
  });

  const combinedRotation = useTransform(() => rawRotation.get() + autoRotation.get());

  useMotionValueEvent(combinedRotation, "change", (latest) => {
    const currentIdx = Math.round(latest / 45);
    setActiveIndex(currentIdx % 8);
  });

  const normalizedIndex = ((activeIndex % 8) + 8) % 8;

  return (
    <section ref={containerRef} className="relative w-full h-[400vh] bg-[#020202]">
      <div className="sticky top-0 w-full h-screen min-h-[500px] md:min-h-[700px] overflow-hidden flex flex-col pt-16 md:pt-24 border-t border-white/5 bg-[#020202]">

      {/* Top Semi-Circle Text Dome */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140vw] sm:w-[120vw] md:w-[700px] aspect-[2.5/1] md:aspect-[2.2/1] bg-[#111] rounded-b-full z-40 flex flex-col items-center justify-end pb-8 md:pb-16 pt-16 sm:pt-20 md:pt-0 shadow-[0_30px_60px_rgba(0,0,0,0.8)] border-b border-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={normalizedIndex}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center w-full px-4"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-medium text-white uppercase tracking-[0.2em] mb-2 text-center drop-shadow-md mt-4 md:mt-0">
              {slides[normalizedIndex].title}
            </h2>
            <div className="w-16 h-[1px] bg-white/20 my-4 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            <p className="text-[#A0A0A0] text-[8px] md:text-[10px] tracking-[0.3em] uppercase font-light text-center">
              {slides[normalizedIndex].subtitle}
            </p>
            <button className="mt-8 md:mt-10 px-6 md:px-8 py-2 md:py-3 border border-white/30 text-white/90 hover:bg-white hover:text-black transition-all duration-300 text-[9px] md:text-[10px] font-medium tracking-widest flex items-center justify-center uppercase rounded-sm bg-black/20 backdrop-blur-sm">
              Explore {slides[normalizedIndex].title}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rotating Wheel Container */}
      <div
        className="absolute left-1/2 top-0 rounded-full overflow-hidden bg-[#070707] z-10 w-[240vw] h-[240vw] -ml-[120vw] -mt-[120vw] md:w-[160vw] md:h-[160vw] md:-ml-[80vw] md:-mt-[80vw] lg:w-[180vh] lg:h-[180vh] lg:-mt-[90vh] lg:-ml-[90vh]"
        style={{
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.9)'
        }}
      >
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ rotate: combinedRotation }}
        >
          {slides.map((slide, i) => {
            const isCurrentlyDown = i === normalizedIndex;

            return (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-[100vw] h-[120.5vw] -ml-[50vw] md:w-[66.5vw] md:h-[80.5vw] md:-ml-[33.25vw] lg:w-[75vh] lg:h-[90.5vh] lg:-ml-[37.5vh] origin-[50%_0%] group cursor-pointer"
                style={{
                  transform: `rotate(${i * -45}deg)`,
                  clipPath: 'polygon(50% 0, 100% 100%, 0 100%)'
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Image Contained in Pie Slice */}
                <div
                  className={`absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out
                    ${isCurrentlyDown ? 'scale-105 group-hover:scale-[1.15]' : 'scale-100 group-hover:scale-[1.03]'}
                  `}
                  style={{ backgroundImage: `url(${slide.image})` }}
                />

                {/* Dimming overlay for inactive slides */}
                <div
                  className={`absolute inset-0 transition-colors duration-700 pointer-events-none
                    ${isCurrentlyDown ? 'bg-black/0' : 'bg-black/70 group-hover:bg-black/40'}
                  `}
                />

                {/* Inner shadow to blend edges into the wheel's rim nicely */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              </div>
            );
          })}
        </motion.div>
      </div>

      </div>
    </section>
  );
}

const ProjectsShowcase = () => {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, { damping: 25, stiffness: 80 });
    
    // Move the track horizontally based on scroll
    // The width of all items + gaps is roughly 250vw
    const trackX = useTransform(smoothProgress, [0, 1], ["10vw", "-260vw"]);

    const projects = [
        { title: "Vogue Paris", category: "High Fashion", img: "https://i.pinimg.com/736x/fe/a5/6f/fea56ff3ba40da48f2cd6c0f7bdb981d.jpg", aspect: "aspect-[3/4]", w: "w-[80vw] md:w-[35vw]", mt: "mt-0" },
        { title: "Miu Miu", category: "Editorial", img: "https://i.pinimg.com/736x/a2/57/8a/a2578ad5f1418c51f15fa96584d01bd1.jpg", aspect: "aspect-[4/5]", w: "w-[70vw] md:w-[28vw]", mt: "mt-[20vh]" },
        { title: "Troya", category: "Fragrance", img: "https://i.pinimg.com/736x/f0/a1/a6/f0a1a60013f06939effd8e2173e9c9df.jpg", aspect: "aspect-[3/5]", w: "w-[85vw] md:w-[30vw]", mt: "mt-[10vh]" },
        { title: "Hermès", category: "Motion", img: "https://i.pinimg.com/736x/1d/e2/e2/1de2e2bb88d8d28ca99ef21a23f02375.jpg", aspect: "aspect-[1/1] md:aspect-[3/4]", w: "w-[90vw] md:w-[45vw]", mt: "mt-[-10vh]" },
        { title: "Cassandre", category: "Apparel", img: "https://i.pinimg.com/1200x/f5/4d/e7/f54de749423d48859ba88631b1c5da50.jpg", aspect: "aspect-[4/5]", w: "w-[75vw] md:w-[32vw]", mt: "mt-[25vh]" },
        { title: "Tiffany & Co", category: "Jewelry", img: "https://i.pinimg.com/736x/eb/94/2a/eb942a34cd26e92d828b9dfb2ff0d922.jpg", aspect: "aspect-[16/9]", w: "w-[95vw] md:w-[50vw]", mt: "mt-[5vh]" },
    ];

    return (
        <section ref={containerRef as any} className="relative h-[400vh] bg-[#020202]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-[#020202] text-white">
                 
                 {/* Elegant Background Text */}
                 <motion.div 
                     className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none z-0 opacity-[0.03] whitespace-nowrap"
                     style={{ x: useTransform(smoothProgress, [0, 1], ["0%", "-40%"]) }}
                 >
                     <h2 className="font-serif text-[45vh] tracking-tighter text-white uppercase flex items-center pt-8">
                         Visual Elegance <span className="mx-16 font-sans font-light italic">Motion</span> Editorial <span className="mx-16 font-sans font-light italic">Aesthetics</span>
                     </h2>
                 </motion.div>

                 {/* Fixed Section Name Overlay */}
                 <div className="absolute top-12 md:top-24 left-6 md:left-[8vw] z-30 mix-blend-difference pointer-events-none flex flex-col items-start">
                     <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[1px] bg-[#E55B3C]" />
                        <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#E55B3C] font-semibold">
                            Curated Collection
                        </span>
                     </div>
                     <h2 className="font-serif text-6xl md:text-8xl lg:text-[10rem] tracking-tighter uppercase leading-[0.85] text-white">
                         Visual
                         <br />
                         <span className="italic font-light opacity-80 pl-8 md:pl-32">Elegance</span>
                     </h2>
                 </div>

                 {/* Bottom Progress Bar */}
                 <div className="absolute bottom-12 left-6 md:left-[8vw] right-6 md:right-[8vw] z-30 flex items-center gap-6">
                     <span className="font-mono text-[10px] tracking-widest uppercase opacity-50">01</span>
                     <div className="h-[1px] flex-1 bg-white/10 relative">
                         <motion.div 
                             className="absolute top-0 left-0 bottom-0 bg-[#E55B3C]" 
                             style={{ scaleX: smoothProgress, transformOrigin: "left" }} 
                         />
                     </div>
                     <span className="font-mono text-[10px] tracking-widest uppercase opacity-50">06</span>
                 </div>

                 {/* Horizontal Scroll Track */}
                 <motion.div 
                     style={{ x: trackX }} 
                     className="flex items-center gap-16 md:gap-[12vw] px-[10vw] md:px-[40vw] relative z-10 w-max"
                 >
                     {projects.map((proj, i) => {
                         // Parallax effect inside each image
                         const imgX = useTransform(smoothProgress, [0, 1], ["-20%", "20%"]);
                         
                         return (
                             <div key={i} className={`relative flex-shrink-0 flex flex-col group cursor-pointer ${proj.w} ${proj.mt} transition-transform duration-700 hover:-translate-y-4`}>
                                 <div className={`w-full ${proj.aspect} overflow-hidden rounded-[2px] relative bg-neutral-900 border border-white/10 shadow-2xl`}>
                                      <motion.img 
                                          style={{ x: imgX, scale: 1.25 }}
                                          src={proj.img}
                                          alt={proj.title}
                                          className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-[0.7] group-hover:brightness-105 group-hover:contrast-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                                      />
                                      {/* Hover Overlay */}
                                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
                                           <span className="font-mono text-[10px] uppercase tracking-[0.3em] bg-white text-black px-8 py-4 rounded-full flex items-center gap-3 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                                               Explore Story <ArrowRight className="w-3 h-3" />
                                           </span>
                                      </div>
                                 </div>
                                 
                                 {/* Floating Index indicator */}
                                 <div className="absolute -top-10 md:-top-16 left-0 flex items-baseline gap-2 opacity-40 group-hover:opacity-100 transition-opacity duration-500 z-20">
                                      <span className="font-serif text-4xl md:text-6xl italic text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)] group-hover:[-webkit-text-stroke:1px_white] transition-all">0{i+1}</span>
                                 </div>
                                 
                                 {/* Text Content */}
                                 <div className="mt-8 flex flex-col relative z-20">
                                      <div className="flex items-center gap-4 mb-4">
                                          <div className="w-0 group-hover:w-12 h-[1px] bg-[#E55B3C] transition-all duration-700 ease-out" />
                                          <span className="font-mono text-[10px] text-white/60 group-hover:text-[#E55B3C] transition-colors duration-500 uppercase tracking-[0.3em]">
                                               {proj.category}
                                          </span>
                                      </div>
                                      <h3 className="font-serif text-3xl md:text-5xl text-white uppercase tracking-tighter leading-none group-hover:pl-4 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">{proj.title}</h3>
                                 </div>
                             </div>
                         )
                     })}
                 </motion.div>
            </div>
        </section>
    );
};

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main ref={containerRef} className="w-full bg-[#020202] text-[#FAFAFA] min-h-screen relative font-sans selection:bg-[#d8cdb4] selection:text-black">
      
      {/* Empire Hero Section */}   
      <section className="relative h-screen w-full bg-[#020202]">
        
        {/* Background GIF */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-[#020202]/0 z-10"></div>
          <img 
            src="https://i.pinimg.com/originals/43/a0/c6/43a0c6d953fe10c5f111d755d847f772.gif"
            alt="Background Animation" 
            className="w-full h-full object-cover opacity-60 mix-blend-screen sticky top-0 h-screen"
          />
        </div>

        {/* Typography Overlay */}
        <div className="relative z-10 w-full h-screen flex flex-col justify-center items-center pointer-events-none sticky top-0 mix-blend-difference px-4">
           <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}
              className="text-[#e0d6c0] font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] mb-6 md:mb-8 border border-[#e0d6c0]/30 px-6 py-2 rounded-full backdrop-blur-md bg-black/10"
           >
              Exclusive Destinations
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
             className="text-6xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-serif tracking-widest text-[#FAFAFA] leading-none mb-8 text-center drop-shadow-2xl uppercase"
             style={{ fontFamily: '"Italiana", serif', textShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
           >
             ASIA TOURS
           </motion.h1>

           <motion.div className="flex flex-col items-center">
              <motion.p 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
                 className="text-xs md:text-sm font-sans tracking-[0.3em] uppercase text-white/70 max-w-lg text-center leading-relaxed"
              >
                 Where modern luxury meets ancient legacy. Experience the pinnacle of immersive travel.
              </motion.p>
           </motion.div>
         </div>
       </section>

       <ProjectsShowcase />
       <DestinationsScrollSection />
       <CircularSlider />

    </main>
  );
}

const DestinationsScrollSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const destinations = [
        {
            title: "Japan",
            subtitle: "Land of the Rising Sun",
            desc: "Experience the harmonious blend of ancient traditions and futuristic innovation. From the serene temples of Kyoto to the neon-lit streets of Tokyo.",
            img: "https://i.pinimg.com/1200x/d2/31/1f/d2311f84ba2cb11ec009e056ae540c87.jpg",
            link: "/destination/japan"
        },
        {
            title: "South Korea",
            subtitle: "Dynamic & Vibrant",
            desc: "Discover a country where royal palaces stand alongside towering skyscrapers, and traditional Hanok villages offer a glimpse into the past.",
            img: "https://i.pinimg.com/1200x/6c/ff/a3/6cffa3b2d95df3948fbaae9e83992dbf.jpg",
            link: "/destination/south-korea"
        }
    ];

    return (
        <section ref={containerRef} className="h-[300vh] relative bg-[#050505]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col md:flex-row bg-[#050505]">
                {/* Decorative Modern Background Elements */}
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
                    <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                        className="w-[120vw] h-[120vw] md:w-[60vw] md:h-[60vw] absolute border border-white/5 rounded-full" 
                    />
                    <motion.div 
                        animate={{ rotate: -360 }} 
                        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                        className="w-[100vw] h-[100vw] md:w-[45vw] md:h-[45vw] absolute border border-[#d8cdb4]/10 rounded-full border-dashed" 
                    />
                </div>

                {/* Left Side: Dynamic Image Masking */}
                <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden z-10">
                    <div className="absolute inset-0 md:inset-12 lg:inset-24 overflow-hidden rounded-none md:rounded-2xl shadow-2xl">
                        {destinations.map((dest, i) => {
                            const opacity = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                const dist = Math.abs(i - current);
                                return dist < 0.6 ? 1 : 0;
                            });
                            
                            const scale = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                const dist = i - current;
                                return 1 + dist * 0.15;
                            });

                            const clipPath = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                if (i === 0) return `inset(0% 0% 0% 0%)`; // base layer
                                
                                // For items after 0, they clip in from the top
                                if (current < i - 1) return `inset(100% 0% 0% 0%)`; // hidden below
                                if (current > i) return `inset(0% 0% 0% 0%)`; // fully visible
                                
                                // Transition phase
                                const progress = current - (i - 1);
                                return `inset(${100 - (progress * 100)}% 0% 0% 0%)`;
                            });

                            return (
                                <motion.div 
                                    key={i} 
                                    style={{ zIndex: i, clipPath }} 
                                    className="absolute inset-0 w-full h-full bg-black"
                                >
                                    <motion.img 
                                        style={{ scale, opacity }} 
                                        src={dest.img} 
                                        alt={dest.title} 
                                        className="w-full h-full object-cover filter brightness-[0.7] sepia-[0.3]" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent md:hidden" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Side: Text & Navigation */}
                <div className="w-full md:w-1/2 h-1/2 md:h-full relative flex items-center justify-center p-8 md:p-16 z-20">
                    {/* Floating Huge Number Behind Text */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[#111] pointer-events-none z-0 overflow-hidden font-serif">
                        {destinations.map((_, i) => {
                            const y = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                return (i - current) * 150;
                            });
                            const opacity = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                const dist = Math.abs(i - current);
                                return dist < 0.5 ? 0.3 : 0;
                            });
                            return (
                                <motion.div key={i} style={{ y, opacity }} className="absolute right-8 md:right-16 text-[15rem] md:text-[25rem] leading-none select-none">
                                    0{i + 1}
                                </motion.div>
                            )
                        })}
                    </div>

                    <div className="w-full max-w-lg relative h-full flex items-center z-10">
                        {destinations.map((dest, i) => {
                            const y = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                return (i - current) * 120;
                            });
                            const opacity = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                const dist = Math.abs(i - current);
                                return 1 - Math.min(1, dist * 1.5);
                            });
                            // Skew effect for entering/leaving text
                            const skewY = useTransform(scrollYProgress, (p) => {
                                const current = p * (destinations.length - 1);
                                const dist = i - current;
                                return dist * 5; // degrees skew
                            });

                            return (
                                <motion.div 
                                    key={i} 
                                    style={{ y, opacity, skewY, zIndex: destinations.length - i }} 
                                    className="absolute w-full flex flex-col pointer-events-auto"
                                >
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-8 h-[1px] bg-[#E55B3C]"></div>
                                        <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-[#E55B3C] uppercase">
                                            {dest.subtitle}
                                        </span>
                                    </div>
                                    
                                    <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-serif tracking-tight text-[#FAFAFA] mb-6 drop-shadow-2xl leading-[0.9]">
                                        {dest.title}
                                    </h2>
                                    
                                    <p className="text-white/60 font-sans font-light text-sm md:text-base leading-relaxed mb-10 max-w-sm pl-12 border-l border-white/10 ml-4">
                                        {dest.desc}
                                    </p>
                                    
                                    <Link 
                                        to={dest.link} 
                                        className="inline-flex items-center gap-4 text-[11px] font-mono tracking-[0.2em] text-white hover:text-[#E55B3C] transition-colors self-start group ml-4"
                                    >
                                        PREPARE JOURNEY 
                                        <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#E55B3C] group-hover:bg-[#E55B3C] transition-colors">
                                            <ArrowRight className="w-3 h-3 group-hover:text-white" />
                                        </span>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

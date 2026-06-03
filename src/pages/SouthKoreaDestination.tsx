import React from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";
import { Footer } from "../components/Footer";
import { Link } from "react-router-dom";

const sectionsData = [
  {
    number: "01",
    label: "GET STARTED",
    title: "What level of traveler are you?",
    description:
      "Determining what level of traveler you are can be an important tool when planning future trips. This travel level guide will help you plan itineraries according to different comfort ratings. What type of traveler are you – novice, moderate, advanced moderate, expert, or expert backpacker?",
    image:
      "https://i.pinimg.com/736x/17/04/d5/1704d52f5090b5531335a49f9194f2ed.jpg",
    imageAlt: "Traveler standing near Korean palace",
  },
  {
    number: "02",
    label: "TRAVEL ESSENTIALS",
    title: "Picking the right Travel Gear!",
    description:
      "The nice thing about beginning traveling is that you don't really need any special gear, you can probably get away with things you already have. Let's start with clothing. A typical mistake travelers make is wearing tight and regular clothes, which will get uncomfortable when walking around.",
    image:
      "https://i.pinimg.com/736x/cc/eb/27/cceb2734051b66c08c8fed67722c08b8.jpg",
    imageAlt: "Traveler hiking in Seoraksan",
  },
  {
    number: "03",
    label: "WHERE YOU GO",
    title: "Understand Your Itinerary & Timing",
    description:
      "To start, print out the travel itinerary and study it. You will want to map out the places to go, things to see, and find out where you can get food or water along the way.",
    image:
      "https://i.pinimg.com/736x/4f/60/a7/4f60a7c9d2ea77a8869e907ef20bf64d.jpg",
    imageAlt: "Public transport in Korea",
  },
];

const testimonialsData = [
  {
    id: 1,
    name: "Elena Rodriguez",
    role: "Travel Photographer",
    text: "South Korea is a mesmerizing blend of ultra-modern aesthetics and deeply respected traditions. Capturing the streets of Seoul was an unforgettable experience.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Randal Boucher",
    role: "UI Designer",
    text: "This guide helped me understand the culture from a real perspective. The places recommended improved my trip significantly.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Marcus Chen",
    role: "Food Enthusiast",
    text: "The gastronomy guide is spot on! From street food in Myeongdong to authentic Korean BBQ, every meal was an adventure.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    role: "Solo Traveler",
    text: "Navigating the public transport was intimidating at first, but the 'Getting Around' tips made exploring the country a breeze.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "David Kim",
    role: "History Buff",
    text: "Walking through the Namsangol Hanok Village felt like stepping back in time. The juxtaposition with the modern city is brilliant.",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Alex Johnson",
    role: "Travel Blogger",
    text: "The hiking trails were absolutely breathtaking. A must-do for nature lovers.",
    image:
      "https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Mia Thompson",
    role: "Cultural Explorer",
    text: "Experiencing a traditional tea ceremony was the highlight of my trip. It's so peaceful.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Liam O'Connor",
    role: "Digital Nomad",
    text: "Seoul is an incredible city for working remotely. Fast internet and amazing cafes everywhere.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
];

function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonialsData.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.children[
        activeIdx
      ] as HTMLElement;
      if (activeElement) {
        scrollRef.current.scrollTo({
          left:
            activeElement.offsetLeft -
            scrollRef.current.offsetWidth / 2 +
            activeElement.offsetWidth / 2,
          behavior: "smooth",
        });
      }
    }
  }, [activeIdx]);

  return (
    <section className="relative min-h-[100svh] py-20 md:py-32 w-full flex flex-col items-center justify-center overflow-hidden bg-[#0B1D26] z-30">
      {/* Background Image of Active Testimonial */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={testimonialsData[activeIdx].image}
            alt="bg"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D26] via-[#0B1D26]/70 to-[#0B1D26]/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full px-4 md:px-12 flex flex-col flex-1 justify-center py-8">
        <div className="text-center mb-12 flex-shrink-0">
          <span className="font-sans text-[#FBD784] text-[12px] md:text-[14px] tracking-[0.3em] font-bold uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-white tracking-wide drop-shadow-lg">
            Traveler Stories
          </h2>
        </div>

        {/* Cards */}
        <div className="w-[100vw] -ml-4 md:-ml-12 flex-shrink-0">
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-8 justify-start items-center h-[300px] md:h-[450px] overflow-x-auto hide-scrollbar px-[20vw] snap-x snap-mandatory"
          >
            {testimonialsData.map((test, i) => {
              const isActive = i === activeIdx;
              return (
                <div
                  key={test.id}
                  onClick={() => setActiveIdx(i)}
                  className={`snap-center flex-shrink-0 group relative cursor-pointer overflow-hidden border border-white/10 w-[180px] md:w-[240px] h-[260px] md:h-[360px] rounded-sm transition-all duration-500 ${
                    isActive
                      ? "z-20 opacity-100 shadow-[0_0_40px_rgba(0,0,0,0.8)] scale-105"
                      : "z-10 opacity-30 hover:opacity-70"
                  }`}
                >
                  <img
                    src={test.image}
                    alt={test.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-500 ${isActive ? "bg-transparent" : "bg-black/60 group-hover:bg-black/40"}`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Text */}
        <div className="mt-8 md:mt-12 text-center min-h-[220px] max-w-4xl mx-auto flex flex-col items-center justify-center flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex justify-center gap-1 text-[#FBD784] text-[10px] md:text-xs mb-4 md:mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star}>★</span>
                ))}
              </div>
              <p className="text-white/90 font-serif text-lg md:text-3xl lg:text-4xl mb-6 md:mb-8 leading-tight italic drop-shadow-md">
                "{testimonialsData[activeIdx].text}"
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 drop-shadow-md">
                <span className="hidden md:block w-8 h-[1px] bg-[#FBD784] opacity-50" />
                <h4 className="text-white font-sans font-bold uppercase tracking-widest text-xs md:text-sm">
                  {testimonialsData[activeIdx].name}
                </h4>
                <span className="text-white/40 hidden md:inline">•</span>
                <span className="text-[#FBD784] text-[10px] md:text-xs font-sans tracking-widest uppercase">
                  {testimonialsData[activeIdx].role}
                </span>
                <span className="hidden md:block w-8 h-[1px] bg-[#FBD784] opacity-50" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const galleryImages = [
  "https://i1-c.pinimg.com/1200x/e5/e6/9b/e5e69b15a47ed565209cfb5672e71e14.jpg",
  "https://i.pinimg.com/736x/7c/2c/47/7c2c47b4a5308f7c7521e453a27afd41.jpg",
  "https://i1-c.pinimg.com/736x/30/84/f6/3084f66729dc4cf448e30a3e77f6b97f.jpg",
  "https://i1-c.pinimg.com/736x/92/c2/8b/92c28b73ebd9cd3a29eea1fb2ffce667.jpg",
  "https://i1-c.pinimg.com/1200x/ac/20/87/ac20873e1da32f9f5573e13d1e732399.jpg",
  "https://i1-c.pinimg.com/1200x/93/76/93/93769324009bfdbee9c2016dd295553c.jpg",
  "https://i1-c.pinimg.com/736x/98/ae/80/98ae80ae60654ffcaf12dc38af04d35e.jpg",
  "https://i1-c.pinimg.com/736x/bd/0d/c0/bd0dc08bf00ec6c2ef8043de8582e19e.jpg",
  "https://i1-c.pinimg.com/1200x/ce/34/68/ce3468e4ff4f13fb21fb4df822eb9a61.jpg",
];

function GallerySection() {
  const targetRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  React.useEffect(() => {
    const updateRange = () => {
      if (scrollRef.current) {
        setScrollRange(scrollRef.current.scrollWidth - window.innerWidth);
      }
    };
    updateRange();
    window.addEventListener("resize", updateRange);
    return () => window.removeEventListener("resize", updateRange);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#0B1D26] z-20">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center bg-[#0B1D26]">

        {/* Overlay Band - Fixed in center */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full z-30 pointer-events-none bg-black/40 backdrop-blur-[2px] border-y border-white/20 py-8 md:py-12 flex flex-col items-center justify-center">
           <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl mb-3 md:mb-5 tracking-[0.1em] uppercase text-center px-4 drop-shadow-2xl">
           SOUTH KOREA
          </h2>
           <p className="text-white/80 font-sans text-[10px] md:text-xs lg:text-sm tracking-[0.3em] uppercase text-center px-4 drop-shadow-md">
           South Korea is a beautiful country known for its technology, culture, and vibrant cities.
          </p>
        </div>

        {/* Animated Progress Bar */}
        <div className="absolute bottom-6 md:bottom-12 left-[10vw] right-[10vw] h-[2px] bg-white/20 z-40 overflow-hidden">
          <motion.div 
            className="h-full bg-[#FBD784] origin-left" 
            style={{ scaleX: scrollYProgress }} 
          />
        </div>

        {/* Horizontal Scroll Track */}
        <motion.div
           ref={scrollRef}
           className="flex h-[100svh] w-max items-stretch"
           style={{ x }}
        >
           {galleryImages.map((src, i) => (
             <div key={i} className="relative w-[100vw] sm:w-[50vw] md:w-[33.33vw] lg:w-[25vw] shrink-0 h-[100svh] group overflow-hidden border-r border-white/10 cursor-pointer bg-[#0B1D26]">
               <img
                  src={src}
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  alt={`Gallery image ${i + 1}`}
               />
               
               {/* Gradients */}
               <div className="absolute inset-0 bg-gradient-to-b from-[#0B1D26]/60 via-transparent to-[#0B1D26]/80 group-hover:opacity-40 transition-opacity duration-700" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
               
               {/* Center Icon/Label visible on hover */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center pointer-events-none drop-shadow-2xl">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl border border-white/40 flex items-center justify-center bg-black/40 backdrop-blur-md mb-4 shadow-xl">
                     <span className="text-white text-xl md:text-2xl">✤</span>
                  </div>
                  <span className="text-white font-sans text-xs tracking-[0.2em] uppercase font-bold text-center w-max shadow-black drop-shadow-md">
                    Scene 0{i + 1}
                  </span>
               </div>
             </div>
           ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SouthKoreaDestination() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main className="min-h-screen bg-[#0B1D26] text-white font-sans selection:bg-white/20">
      {/* Hero Section */}
      <section className="relative h-[100svh] md:h-screen w-full overflow-hidden flex flex-col items-center justify-center pt-20 px-4 md:px-16 lg:px-32">
        {/* Background */}
        <motion.div
          className="absolute inset-0 z-0 bg-black/20"
          style={{ y, willChange: "transform" }}
        >
          <img
            src="https://i.pinimg.com/originals/55/20/40/552040636164a7a6a180a240b3295c94.gif"
            // src="https://i.pinimg.com/originals/26/41/06/264106e191ad0c13ca78b9ea4af038bf.gif"
            // src="https://i.pinimg.com/originals/fe/48/3d/fe483d844637d59326a8a44108325dae.gif"
            // src="https://i.pinimg.com/originals/f4/d8/cb/f4d8cb2aab2c43149cec05308526efdb.gif"
            alt="South Korea Mountains"
            className="w-full h-full object-cover object-center md:object-[center_30%]"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        {/* Gradients */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#0B1D26]/50 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#0B1D26] via-[#0B1D26]/50 to-transparent z-10" />

        {/* Full-width Typography */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden"
          style={{
            y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]),
            willChange: "transform",
          }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="text-[22vw] md:text-[14vw] lg:text-[14vw] leading-none font-display text-white/50 tracking-tighter mix-blend-screen whitespace-nowrap drop-shadow-2xl"
          >
            SOUTH KOREA
          </motion.h1>
        </motion.div>
      </section>

      {/* Content Sections */}
      <section className="relative z-20 flex flex-col bg-[#0B1D26]">
        {sectionsData.map((section, idx) => {
          const isReversed = idx % 2 !== 0;

          return (
            <motion.div
              key={section.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.8 }}
              className={`sticky top-0 flex flex-col justify-center min-h-[100svh] items-center w-full bg-[#0B1D26] z-20`}
              style={{ zIndex: 20 + idx }}
            >
              <div
                className={`max-w-[1400px] w-full mx-auto px-6 md:px-16 lg:px-32 flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} items-center justify-between gap-12 lg:gap-32`}
              >
                {/* Text Side */}
                <div className="flex-1 relative order-2 lg:order-none max-w-xl xl:max-w-2xl">
                  {/* Huge Number Background */}
                  <div className="absolute -top-[100px] -left-12 md:-left-[10%] lg:-left-24 text-[180px] md:text-[240px] font-sans font-bold leading-none text-white/5 select-none -z-10 pointer-events-none tracking-tighter">
                    {section.number}
                  </div>

                  <div className="flex items-center gap-6 mb-6">
                    <span className="w-16 h-[2px] bg-[#FBD784]" />
                    <span className="font-sans text-[#FBD784] text-[12px] md:text-[14px] tracking-[0.3em] font-bold uppercase">
                      {section.label}
                    </span>
                  </div>

                  <h2 className="text-4xl md:text-5xl lg:text-[64px] font-serif leading-[1.2] tracking-wide mb-8">
                    {section.title}
                  </h2>

                  <p className="text-base text-white/70 leading-relaxed font-sans font-bold w-full mb-8">
                    {section.description}
                  </p>

                  <button className="flex items-center gap-3 text-[#FBD784] hover:text-white transition-colors group">
                    <span className="font-sans text-sm font-bold">
                      read more
                    </span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Image Side */}
                <div className="flex-1 w-full order-1 lg:order-none flex justify-center">
                  <div className="relative aspect-[3/4] w-full max-w-[380px] lg:max-w-[480px] mx-auto shadow-2xl overflow-hidden rounded-md">
                    <img
                      src={section.image}
                      alt={section.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        {/* Spacer allows the last section to stay sticky while the next section comes into view */}
        <div className="h-[100svh] w-full pointer-events-none" />
      </section>

      <GallerySection />

      <TestimonialsSection />

      <Footer />
    </main>
  );
}

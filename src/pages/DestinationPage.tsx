import React from "react";
import { useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";

const destinationData = {
  "japan": {
    name: "Japan",
    subtitle: "Land of the Rising Sun",
    image: "https://i1-c.pinimg.com/1200x/89/f7/e4/89f7e47a9e3b079f26245d6967d63e54.jpg",
    description: "Discover a fascinating mix of deep heritage and futuristic innovation. Wander through ancient temples, enjoy exquisite cuisine, and marvel at breathtaking landscapes.",
    tags: ["Mount Fuji", "Sushi", "Temples", "Neon Cities"],
    bgColor: "from-[#2a2420]"
  },
  "south-korea": {
    name: "South Korea",
    subtitle: "Land of the Morning Calm",
    image: "https://i1-c.pinimg.com/1200x/5c/91/21/5c91215cd9465af990de4a55e56ed631.jpg",
    description: "Experience the vibrant energy of global pop culture perfectly intertwined with deep historical roots. From palaces in Seoul to volcanic landscapes in Jeju.",
    tags: ["K-Pop", "Hanok Villages", "Street Food", "Temple Stays"],
    bgColor: "from-blue-900/40"
  }
};

export function DestinationPage() {
  const { slug } = useParams<{ slug: string }>();
  const data = slug && destinationData[slug as keyof typeof destinationData];
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [time, setTime] = React.useState<string>("");

  React.useEffect(() => {
    // If we want destination specific timezones:
    const timezones: Record<string, string> = {
      "japan": "Asia/Tokyo",
      "south-korea": "Asia/Seoul"
    };

    const tz = slug ? timezones[slug] : "UTC";

    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { 
        timeZone: tz, 
        hour: "2-digit", 
        minute: "2-digit",
        second: "2-digit",
        hour12: true 
      }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [slug]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
        <h1 className="text-3xl font-display">Destination Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-white/20">
      {/* Hero Header */}
      <div className="relative h-[80vh] flex items-center justify-center">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y, opacity }}
        >
          <div className={`absolute inset-0 bg-gradient-to-b ${data.bgColor} to-[#050505] z-10 opacity-80`} />
          <img 
            src={data.image} 
            alt={data.name} 
            className="w-full h-full object-cover object-center opacity-50 transition-all duration-1000"
          />
        </motion.div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/20 bg-white/5 backdrop-blur-md"
          >
            <span className="font-mono text-xs md:text-sm tracking-widest text-white/90">
              LOCAL TIME: {time}
            </span>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-white/70 mb-4"
          >
            {data.subtitle}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-display font-light tracking-tighter"
          >
            {data.name}
          </motion.h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-12 lg:px-24 py-24 pb-48">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-display font-light">
              Embark on a completely new sensory experience.
            </h2>
            <p className="font-sans text-lg md:text-xl text-white/60 font-light leading-relaxed">
              {data.description}
            </p>
            <button className="group relative inline-flex items-center gap-4 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-500">
              <span className="font-sans text-xs uppercase tracking-[0.2em]">Explore Deals</span>
              <span className="w-8 h-[1px] bg-white group-hover:bg-black transition-colors" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {data.tags.map((tag, idx) => (
              <div 
                key={tag}
                className={`p-8 border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center text-center transition-colors hover:bg-white/10 ${idx === 1 || idx === 2 ? 'translate-y-12' : ''}`}
              >
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-white/80">{tag}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export function CustomizedTour() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] w-full font-sans flex flex-col justify-center relative overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, filter: "none" }}
          animate={{ scale: 1, filter: "brightness(0.4) saturate(0.8) sepia(0.2)" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="https://i.pinimg.com/originals/26/41/06/264106e191ad0c13ca78b9ea4af038bf.gif"
            alt="Moody Kyoto Pagoda"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        {/* Gradients to add depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent w-full md:w-[60%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050505] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050505] to-transparent" />
      </div>

      {/* Header / Nav */}
      <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20 flex justify-between items-center">
        <Link
          to="/"
          className="group flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-[#050505] transition-all">
            <ArrowLeft className="w-3 h-3" />
          </span>
          Return
        </Link>
        <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#E55B3C] animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white/50">Accepting Requests</span>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 pt-24 pb-12">
        {/* Left Typography Area */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-[#E55B3C]" />
              <h2 className="font-mono text-xs uppercase tracking-[0.4em] text-[#E55B3C]">
                Bespoke Experiences
              </h2>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-[6.5rem] tracking-tighter text-white mb-8 leading-[0.9] drop-shadow-2xl">
              Craft Your <br />
              <span className="font-light italic text-white/60">Signature</span> <br />
              Journey.
            </h1>

            <p className="font-sans text-sm md:text-base text-white/60 leading-relaxed max-w-md border-l border-white/20 pl-6 py-2">
              Every traveler sees things through a different lens. Share your
              vision, and our artisans will curate a one-of-a-kind itinerary
              balancing hidden pathways and iconic landscapes.
            </p>
          </motion.div>
        </div>

        {/* Right Form Area */}
        <div className="w-full lg:w-1/2 flex justify-end">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="w-full max-w-lg bg-[#050505]/40 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl relative"
            style={{ perspective: "1000px" }}
          >
            {/* Subtle glow effect behind form */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#E55B3C]/5 blur-[100px] rounded-full pointer-events-none" />

            <AnimatePresence mode="wait">
                {!isSuccess ? (
                    <motion.form 
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                        onSubmit={handleSubmit} 
                        className="space-y-10 relative z-10"
                    >
                        <div className="space-y-2">
                            <h3 className="text-white font-serif text-2xl">Commence the curation</h3>
                            <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest">Connect with an artisan</p>
                        </div>

                        {/* Custom Input Fields */}
                        <div className="space-y-8">
                            <div className="relative group">
                                <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-[#E55B3C] transition-colors">Explorer Name</label>
                                <input
                                    type="text"
                                    required
                                    id="name"
                                    className="w-full bg-transparent border-b border-white/20 pb-3 font-serif text-xl text-white outline-none focus:border-[#E55B3C] transition-colors duration-300 placeholder-white/10"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div className="relative group">
                                <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-[#E55B3C] transition-colors">Digital Contact</label>
                                <input
                                    type="email"
                                    required
                                    id="email"
                                    className="w-full bg-transparent border-b border-white/20 pb-3 font-serif text-xl text-white outline-none focus:border-[#E55B3C] transition-colors duration-300 placeholder-white/10"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="relative group">
                                <label htmlFor="interests" className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 group-focus-within:text-[#E55B3C] transition-colors">Visions & Interests</label>
                                <input
                                    type="text"
                                    required
                                    id="interests"
                                    className="w-full bg-transparent border-b border-white/20 pb-3 font-serif text-xl text-white outline-none focus:border-[#E55B3C] transition-colors duration-300 placeholder-white/10"
                                    placeholder="Culinary, History, Nature..."
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full relative overflow-hidden group bg-white text-[#050505] rounded-[1rem] py-5 px-8 flex items-center justify-between transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:bg-[#E55B3C] hover:text-white"
                        >
                            <span className="font-mono text-[10px] uppercase tracking-[0.3em] font-bold">
                            {isSubmitting ? "Transmitting..." : "Initiate Journey"}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-[#050505]/10 flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300 group-hover:bg-white/20">
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </button>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-12 text-center relative z-10 space-y-6"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className="w-20 h-20 rounded-full border border-[#E55B3C]/30 flex items-center justify-center bg-[#E55B3C]/10"
                        >
                            <CheckCircle2 className="w-10 h-10 text-[#E55B3C]" />
                        </motion.div>
                        <h3 className="text-white font-serif text-3xl">Vision Initialized</h3>
                        <p className="text-white/60 text-sm font-sans leading-relaxed max-w-xs">
                            Your intentions have reached our artisans. A curated blueprint will be delivered to you shortly.
                        </p>
                        <button 
                            onClick={() => setIsSuccess(false)}
                            className="mt-8 text-[10px] font-mono uppercase tracking-widest text-white/50 border-b border-white/20 pb-1 hover:text-[#E55B3C] hover:border-[#E55B3C] transition-colors"
                        >
                            Submit Another
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

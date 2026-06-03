import { motion } from 'motion/react';
import React from 'react';

export function ContactSection() {
  return (
    <section id="contacts" className="relative w-full h-screen min-h-[700px] flex items-center justify-start px-8 md:px-12 lg:px-24 overflow-hidden z-20">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=2000&auto=format&fit=crop" 
          alt="Mount Fuji with cherry blossoms" 
          className="w-full h-full object-cover sepia-[.3] contrast-[1.1] saturate-[0.8] brightness-90"
        />
        <div className="absolute inset-0 bg-[#050505]/20 backdrop-blur-[2px]" />
      </div>

      {/* Form Panel */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg bg-[#141414]/50 backdrop-blur-xl rounded-3xl p-10 md:p-12 border border-kimono-white/20 shadow-2xl"
      >
        <h2 className="font-serif text-3xl md:text-4xl text-kimono-white mb-2 leading-tight">
          Want to join us,<br />
          but still have questions?
        </h2>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-kimono-white/60 mb-10">
          Leave a request
        </p>

        <form className="flex flex-col gap-8">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Your name" 
              className="w-full bg-transparent border-none outline-none font-sans text-kimono-white placeholder:text-kimono-white/40 pb-2 interactive"
            />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-kimono-white/20 group-focus-within:bg-lime-accent transition-colors duration-300" />
          </div>

          <div className="relative group">
            <input 
              type="tel" 
              placeholder="Phone number" 
              className="w-full bg-transparent border-none outline-none font-sans text-kimono-white placeholder:text-kimono-white/40 pb-2 interactive"
            />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-kimono-white/20 group-focus-within:bg-lime-accent transition-colors duration-300" />
          </div>

          <div className="relative group mb-4">
            <input 
              type="text" 
              placeholder="Comment" 
              className="w-full bg-transparent border-none outline-none font-sans text-kimono-white placeholder:text-kimono-white/40 pb-2 interactive"
            />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-kimono-white/20 group-focus-within:bg-lime-accent transition-colors duration-300" />
          </div>

          <button 
            type="button"
            className="w-full bg-mountain-cream text-mist-black font-sans font-medium hover:bg-lime-accent transition-colors py-4 rounded-full interactive"
          >
            Send
          </button>
        </form>
      </motion.div>

    </section>
  );
}

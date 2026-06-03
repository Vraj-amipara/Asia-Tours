import React from 'react';

export function Footer() {
  return (
    <footer className="w-full bg-[#020202] border-t border-white/10 py-12 px-6 lg:px-12 z-40 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-serif tracking-[0.2em] uppercase text-white/90 text-lg">
            Nomad Tours
          </span>
          <span className="font-sans text-[10px] text-white/50 tracking-[0.1em]">
            Embrace the unknown in Asia.
          </span>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex gap-6">
            <a href="#" className="font-sans text-[10px] text-white/50 hover:text-white transition-colors tracking-[0.2em] uppercase">Instagram</a>
            <a href="#" className="font-sans text-[10px] text-white/50 hover:text-white transition-colors tracking-[0.2em] uppercase">Twitter</a>
            <a href="#" className="font-sans text-[10px] text-white/50 hover:text-white transition-colors tracking-[0.2em] uppercase">Contact</a>
          </div>
          <span className="font-sans text-[10px] text-white/50 tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
}


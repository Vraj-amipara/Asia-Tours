import { motion } from 'motion/react';
import React from 'react';

const panels = [
  {
    letter: 'J',
    image: 'https://i1-c.pinimg.com/1200x/b1/4a/85/b14a85e6ef30b5996297e1816ed511c6.jpg', // Autumn temple/leaves
  },
  {
    letter: 'A',
    image: 'https://i.pinimg.com/736x/cc/2a/49/cc2a4986cc8e45a854da141385045ee4.jpg', // Fuji
  },
  {
    letter: 'P',
    image: 'https://i.pinimg.com/736x/54/fb/46/54fb4636f227eef0be9ec11ee79c93d4.jpg', // Kiyomizu-dera / Temple
  },
  {
    letter: 'A',
    image: 'https://i.pinimg.com/736x/dd/5f/27/dd5f27d303c830e8121ebcd423746b25.jpg', // Bamboo / Trees
  },
  {
    letter: 'N',
    image: 'https://i.pinimg.com/736x/3a/19/cb/3a19cb392e80c2f9a29e6f400d8a95c0.jpg', // Osaka Neon / Tower
  }
];

export function JapanLettersSection() {
  return (
    <section className="w-full bg-[#050505] py-[30px] px-4 md:px-8 mb-20">
      <div className="w-full h-[60vh] md:h-[90vh] flex gap-[2px] rounded-3xl overflow-hidden shadow-2xl">
        {panels.map((panel, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
            className="group relative flex-1 h-full overflow-hidden"
          >
            <img 
              src={panel.image} 
              alt={`Japan ${panel.letter}`} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
            />
            {/* Subtle dark overlay for readability */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            
            {/* White Letter */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-kimono-white font-serif text-6xl md:text-[8rem] lg:text-[12rem] xl:text-[16rem] leading-none text-shadow-lg drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                {panel.letter}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

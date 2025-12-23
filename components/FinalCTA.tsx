import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full h-[80vh] flex flex-col items-center justify-center bg-black overflow-hidden border-t border-neutral-900">
      
      {/* Intense Particles */}
      <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-20 bg-violent-red opacity-50"
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `-20%`
                }}
                animate={{
                    top: ['0%', '120%'],
                    opacity: [0, 0.5, 0]
                }}
                transition={{
                    duration: Math.random() * 0.5 + 0.2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "linear"
                }}
              />
          ))}
      </div>

      <div className="relative z-10 text-center space-y-8 p-4">
        <motion.h2 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-display text-6xl md:text-9xl text-white uppercase"
        >
            DRINK THE 
            <span className="text-transparent bg-clip-text bg-gradient-to-t from-violent-red to-white block drop-shadow-[0_0_25px_rgba(255,0,0,0.8)]">
                POWER
            </span>
        </motion.h2>

        <motion.div
            whileHover={{ scale: 1.1 }}
            className="inline-block"
        >
            <Button className="text-3xl px-12 py-6 bg-red-600 hover:bg-red-500 border-none shadow-[0_0_50px_rgba(255,0,0,0.6)] animate-pulse-fast">
                BUY BADDY BEANS
            </Button>
        </motion.div>
      </div>
      
      {/* Footer minimal */}
      <div className="absolute bottom-4 text-neutral-600 font-sans text-xs tracking-widest uppercase">
        © 2024 BADDY BEANS. ALL RIGHTS RESERVED. DO NOT CONSUME IF WEAK.
      </div>
    </section>
  );
};

export default FinalCTA;
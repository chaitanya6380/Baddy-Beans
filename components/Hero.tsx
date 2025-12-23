import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from './ui/Button';
import { Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Central Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-violent-red to-transparent opacity-50 z-0">
         <motion.div 
           className="w-full bg-white h-20 blur-md absolute top-0"
           animate={{ top: ['-10%', '110%'] }}
           transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
         />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000_80%)] z-10 pointer-events-none" />

      {/* Main Content */}
      <motion.div 
        className="relative z-20 text-center flex flex-col items-center gap-6"
        style={{ y: y1, opacity }}
      >
        <motion.div
           initial={{ opacity: 0, y: -50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-display text-7xl md:text-[10rem] leading-none uppercase text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            NO MERCY
          </h2>
          <h2 className="font-display text-7xl md:text-[10rem] leading-none uppercase text-violent-red drop-shadow-[0_0_20px_rgba(255,0,0,0.6)] animate-pulse">
            ONLY ENERGY
          </h2>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative group cursor-pointer"
        >
            {/* Product Placeholder - Glowing Bag */}
            <div className="w-64 h-80 md:w-80 md:h-96 bg-neutral-900 border border-neutral-800 rounded-sm relative overflow-hidden shadow-[0_0_50px_rgba(255,0,0,0.2)] group-hover:shadow-[0_0_80px_rgba(255,0,0,0.5)] transition-shadow duration-500">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/400/600?grayscale')] bg-cover opacity-50 mix-blend-overlay"></div>
                
                {/* Bag Design */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 border-2 border-transparent group-hover:border-violent-red/30 transition-colors">
                    <Zap className="w-24 h-24 text-violent-red mb-4 drop-shadow-[0_0_10px_red]" />
                    <h3 className="font-display text-5xl text-white text-center leading-none">BADDY<br/>BEANS</h3>
                    <div className="w-full h-1 bg-violent-red mt-4 shadow-[0_0_10px_red]"></div>
                    <p className="font-sans text-xs tracking-widest mt-2 text-neutral-400">PURE ADRENALINE ROAST</p>
                </div>

                {/* Internal Energy Glow */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-violent-red/20 to-transparent"></div>
            </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Button onClick={() => document.getElementById('product')?.scrollIntoView({behavior:'smooth'})}>
            UNLEASH IT
          </Button>
        </motion.div>
      </motion.div>

      {/* Fog/Smoke layers */}
      <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-black to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { motion } from 'framer-motion';

const ProductShowcase: React.FC = () => {
  const statements = [
    "HIGH CAFFEINE.",
    "ZERO APOLOGY.",
    "BUILT FOR DOMINANCE."
  ];

  return (
    <section id="product" className="relative w-full py-32 flex flex-col items-center overflow-hidden bg-black">
      {/* Background Veins */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,50 Q400,0 800,100 T1600,50" stroke="#8a0000" strokeWidth="2" fill="none" />
            <path d="M0,150 Q300,300 600,100 T1200,200" stroke="#8a0000" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
        
        {/* Product Visual */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
        >
            <div className="relative w-full max-w-md mx-auto aspect-square">
                 {/* Energy Halo */}
                 <div className="absolute inset-0 rounded-full border border-violent-red/30 animate-[spin_10s_linear_infinite]"></div>
                 <div className="absolute inset-4 rounded-full border border-violent-red/10 animate-[spin_15s_linear_infinite_reverse]"></div>
                 
                 {/* Product */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-64 bg-neutral-900 border border-neutral-700 relative shadow-[0_0_60px_rgba(255,0,0,0.4)] flex flex-col items-center justify-center p-4">
                        <div className="text-6xl font-display text-white">BB</div>
                        <div className="text-violent-red font-sans tracking-widest text-xs mt-2">DANGER</div>
                        <div className="absolute -right-2 top-10 w-4 h-full bg-neutral-800 skew-y-12 origin-top-left -z-10 brightness-50"></div>
                    </div>
                 </div>
            </div>
        </motion.div>

        {/* Brutal Copy */}
        <div className="flex-1 flex flex-col gap-12">
            {statements.map((text, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 100, skewX: -20 }}
                    whileInView={{ opacity: 1, x: 0, skewX: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: i * 0.1 }}
                    className="relative"
                >
                    <h3 className="font-display text-6xl md:text-8xl text-white uppercase italic leading-none hover:text-violent-red transition-colors duration-200 cursor-default">
                        {text}
                    </h3>
                    <div className="w-0 group-hover:w-full h-1 bg-violent-red transition-all duration-300"></div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
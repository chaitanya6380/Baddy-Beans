import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Skull, Flame, Activity } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { icon: Zap, text: "EXTREME CAFFEINE" },
    { icon: Activity, text: "INSTANT FOCUS" },
    { icon: Skull, text: "NO CRASH" },
    { icon: Flame, text: "PURE INTENSITY" },
  ];

  return (
    <section className="w-full py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background flicker effect */}
      <div className="absolute inset-0 bg-violent-red/5 mix-blend-color-dodge animate-pulse pointer-events-none"></div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(138, 0, 0, 0.2)' }}
                    className="border border-neutral-800 p-8 flex flex-col items-center text-center gap-6 bg-black relative group overflow-hidden"
                >
                    {/* Hover lightning flash */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:animate-flash pointer-events-none"></div>

                    <feature.icon className="w-12 h-12 text-violent-red mb-2 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
                    <h4 className="font-display text-3xl text-white uppercase tracking-wider group-hover:text-violent-red transition-colors">
                        {feature.text}
                    </h4>
                    <div className="w-12 h-1 bg-neutral-800 group-hover:bg-white transition-colors duration-300"></div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
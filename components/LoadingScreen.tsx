import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Sequence timer
    const t1 = setTimeout(() => setStage(1), 500); // Initial delay
    const t2 = setTimeout(() => setStage(2), 1500); // Strike
    const t3 = setTimeout(() => {
      setStage(3);
      setTimeout(onComplete, 800); // Fade out
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      {/* Stage 1: Darkness & Rumble (Audio implied) */}
      
      {/* Stage 2: The Strike */}
      {stage >= 1 && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: '100%' }}
          transition={{ duration: 0.1, ease: "linear" }}
          className="absolute w-1 bg-white shadow-[0_0_50px_20px_rgba(255,0,0,1)]"
          style={{ left: '50%', transform: 'translateX(-50%)' }}
        />
      )}

      {/* Lightning Branches - Only show briefly */}
      {stage === 2 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
           <motion.path
             d="M50 0 L45 20 L55 40 L48 60 L52 80 L50 100"
             stroke="red"
             strokeWidth="0.5"
             fill="none"
             initial={{ pathLength: 0, opacity: 0 }}
             animate={{ pathLength: 1, opacity: 1 }}
             transition={{ duration: 0.2 }}
           />
        </svg>
      )}

      {/* Stage 3: Logo Reveal */}
      <AnimatePresence>
        {stage >= 2 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.4, type: "spring", bounce: 0.5 }}
            className="relative z-10 text-center"
          >
            <h1 className="font-display text-8xl md:text-9xl text-white tracking-tighter uppercase italic leading-none">
              BADDY
              <span className="block text-violent-red drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">
                BEANS
              </span>
            </h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-400 font-sans tracking-[1em] text-sm mt-4"
            >
                SYSTEM BREACH DETECTED
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Flash effect */}
      {stage === 2 && (
         <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-white z-20"
         />
      )}
    </motion.div>
  );
};

export default LoadingScreen;
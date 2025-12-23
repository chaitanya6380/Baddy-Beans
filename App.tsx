import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import Features from './components/Features';
import FinalCTA from './components/FinalCTA';
import BackgroundStorm from './components/BackgroundStorm';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.main 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-black min-h-screen w-full relative selection:bg-violent-red selection:text-white"
        >
          <BackgroundStorm />
          <div className="relative z-10">
            <Hero />
            <ProductShowcase />
            <Features />
            <FinalCTA />
          </div>
        </motion.main>
      )}
    </>
  );
};

export default App;
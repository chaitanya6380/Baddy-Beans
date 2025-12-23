import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "relative overflow-hidden font-display uppercase tracking-wider px-8 py-4 text-2xl transition-all duration-75 clip-path-slant";
  
  const variants = {
    primary: "bg-violent-red text-black hover:bg-white hover:text-violent-red border-2 border-violent-red shadow-[0_0_20px_rgba(255,0,0,0.5)] hover:shadow-[0_0_40px_rgba(255,255,255,0.8)]",
    outline: "bg-transparent text-violent-red border-2 border-violent-red hover:bg-violent-red hover:text-black shadow-[0_0_10px_rgba(255,0,0,0.3)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {/* Glitch effect overlay could go here */}
    </motion.button>
  );
};
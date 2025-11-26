import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = "", onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;

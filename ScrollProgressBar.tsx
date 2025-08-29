import { motion } from 'motion/react';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export function ScrollProgressBar() {
  const { scrollProgress } = useScrollAnimations();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-white to-amber-200"
        style={{ 
          scaleX: scrollProgress,
          transformOrigin: "0%"
        }}
      />
    </motion.div>
  );
}
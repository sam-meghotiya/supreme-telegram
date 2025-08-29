import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export function HeroSection() {
  const { scrollY } = useScrollAnimations();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{
          y: scrollY * 0.5
        }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1588333238932-00b5d607f7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBibGFjayUyMHdoaXRlfGVufDF8fHx8MTc1NjMwODE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury abstract background"
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* Floating Geometric Elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full"
        animate={{
          y: [0, -20, 0],
          opacity: [0.2, 0.8, 0.2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-1 h-8 bg-gradient-to-b from-white/40 to-transparent"
        animate={{
          y: [0, 15, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-3 h-3 border border-white/30 rounded-full"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Status Badge */}
        <motion.div 
          className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
          <span className="text-white/90 text-sm tracking-wide uppercase">Launching Soon</span>
        </motion.div>
        
        {/* Main Heading */}
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          The Future
          <br />
          <motion.span 
            className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Learns You
          </motion.span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p 
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          An AI so intuitive, it understands you before you understand yourself
        </motion.p>
        
        {/* CTA Button */}
        <motion.button 
          className="group relative px-8 py-4 bg-white text-black text-lg hover:bg-gray-100 transition-all duration-300 rounded-full overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Request Early Access</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </motion.button>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <motion.div 
            className="flex flex-col items-center space-y-2 text-white/60"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm tracking-wide">Discover</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/60 to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
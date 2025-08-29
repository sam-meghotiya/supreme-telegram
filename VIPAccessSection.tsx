import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useInView, useScrollAnimations } from './hooks/useScrollAnimations';

export function VIPAccessSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { scrollY } = useScrollAnimations();
  const [sectionRef, sectionInView] = useInView(0.2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In a real app, this would send to your backend
      console.log('VIP Access requested for:', email);
    }
  };

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{
          y: scrollY * -0.3
        }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1679639539537-0d2e452890f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYnJhaW4lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTYzMDgxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="AI background"
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 3) * 20}%`
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5
          }}
        />
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black"></div>

      <motion.div 
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        {/* VIP Badge */}
        <motion.div 
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-sm border border-white/30 rounded-full mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={sectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div 
            className="w-3 h-3 bg-amber-400 rounded-full mr-3"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-white text-sm tracking-widest uppercase">Exclusive Invitation</span>
        </motion.div>

        {/* Main Content */}
        <motion.h2 
          className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          VIP Early-Access
          <br />
          <motion.span 
            className="bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={sectionInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Invitation
          </motion.span>
        </motion.h2>

        <motion.p 
          className="text-xl md:text-2xl text-gray-300 mb-4 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Join the inner circle before it's public.
        </motion.p>

        <motion.p 
          className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Be among the first to experience the future of AI. Limited spots available for early adopters who want to shape the next generation of intelligent systems.
        </motion.p>

        {/* Form */}
        {!submitted ? (
          <motion.form 
            onSubmit={handleSubmit} 
            className="max-w-md mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-all duration-300"
                whileFocus={{ scale: 1.02, borderColor: "rgba(255,255,255,0.5)" }}
              />
              <motion.button
                type="submit"
                className="px-8 py-4 bg-white text-black rounded-full hover:bg-gray-100 transition-all duration-300 whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Access
              </motion.button>
            </div>
          </motion.form>
        ) : (
          <motion.div 
            className="max-w-md mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
          >
            <div className="p-8 bg-gradient-to-r from-emerald-900/30 to-emerald-800/30 backdrop-blur-sm border border-emerald-400/30 rounded-3xl">
              <motion.div 
                className="w-16 h-16 bg-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </motion.div>
              <motion.h3 
                className="text-2xl text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Welcome to the Inner Circle
              </motion.h3>
              <motion.p 
                className="text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                You'll be among the first to know when we launch. Check your email for exclusive updates.
              </motion.p>
            </div>
          </motion.div>
        )}

        {/* Benefits */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {[
            { icon: "🚀", title: "First Access", desc: "Be the first to experience our revolutionary AI platform" },
            { icon: "💎", title: "Premium Features", desc: "Exclusive access to advanced capabilities and features" },
            { icon: "🎯", title: "Shape the Future", desc: "Your feedback will directly influence our development" }
          ].map((benefit, index) => (
            <motion.div 
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={sectionInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <motion.div 
                className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
              >
                <span className="text-white text-xl">{benefit.icon}</span>
              </motion.div>
              <h4 className="text-white text-lg mb-2">{benefit.title}</h4>
              <p className="text-gray-400 text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
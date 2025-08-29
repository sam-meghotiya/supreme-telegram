import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useInView, useScrollAnimations } from './hooks/useScrollAnimations';

export function FeaturesSection() {
  const features = [
    {
      title: "It learns you before you learn it.",
      description: "Advanced neural patterns that adapt to your thinking style, preferences, and goals before you even realize them yourself.",
      icon: "🧠",
      number: "01",
      image: "https://images.unsplash.com/photo-1645839078449-124db8a049fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3NTYzMDgxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Answers before you even ask",
      description: "Lightning-fast problem solving with context awareness that anticipates your needs and delivers solutions instantly.",
      icon: "⚡",
      number: "02",
      image: "https://images.unsplash.com/photo-1679639539537-0d2e452890f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYnJhaW4lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTYzMDgxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Unlock hidden levels of learning",
      description: "Discover knowledge pathways and connections that traditional learning methods never reveal.",
      icon: "🔓",
      number: "03",
      image: "https://images.unsplash.com/photo-1588333238932-00b5d607f7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pbWFsaXN0JTIwYWJzdHJhY3QlMjBibGFjayUyMHdoaXRlfGVufDF8fHx8MTc1NjMwODE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Track achievements they don't want you to see",
      description: "Uncover your true potential with metrics and insights that reveal capabilities beyond conventional assessments.",
      icon: "👁️",
      number: "04",
      image: "https://images.unsplash.com/photo-1645839078449-124db8a049fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwbmV1cmFsJTIwbmV0d29ya3hlbnwxfHx8fDE3NTYzMDgxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const { scrollY } = useScrollAnimations();
  const [sectionRef, sectionInView] = useInView(0.1);
  const [headerRef, headerInView] = useInView(0.2);

  return (
    <section ref={sectionRef} className="relative py-32 bg-gradient-to-b from-white via-gray-50/30 to-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -right-32 w-96 h-96 bg-gradient-to-br from-black/5 to-transparent rounded-full blur-3xl"
          style={{
            y: scrollY * 0.2
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-32 w-96 h-96 bg-gradient-to-tr from-gray-900/5 to-transparent rounded-full blur-3xl"
          style={{
            y: scrollY * -0.1
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          ref={headerRef}
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Label */}
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-black/5 backdrop-blur-sm border border-black/10 rounded-full mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-2 h-2 bg-black rounded-full mr-3"></div>
            <span className="text-black/70 text-sm tracking-widest uppercase font-medium">Features</span>
          </motion.div>

          <div className="space-y-8">
            <motion.h2 
              className="text-5xl md:text-6xl lg:text-7xl text-black tracking-tight leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Beyond Traditional
              <br />
              <motion.span 
                className="bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={headerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Intelligence
              </motion.span>
            </motion.h2>

            {/* Decorative Line */}
            <motion.div
              className="w-24 h-px bg-gradient-to-r from-transparent via-black/30 to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              animate={headerInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />

            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Experience AI that doesn't just respond—it anticipates, learns, and evolves with you through revolutionary capabilities that redefine intelligence.
            </motion.p>
          </div>
        </motion.div>

        {/* Features Layout */}
        <div className="space-y-32">
          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({ feature, index }: { feature: any; index: number }) {
  const [cardRef, cardInView] = useInView(0.3);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
      initial={{ opacity: 0, y: 80 }}
      animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
    >
      {/* Content */}
      <motion.div 
        className={`space-y-8 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={cardInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {/* Feature Number */}
        <motion.div
          className="flex items-center space-x-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={cardInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center">
            <span className="text-white text-xl font-medium">{feature.number}</span>
          </div>
          <motion.div
            className="text-5xl"
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5
            }}
          >
            {feature.icon}
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h3 
          className="text-3xl md:text-4xl lg:text-5xl text-black leading-tight tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {feature.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-xl text-gray-600 leading-relaxed max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {feature.description}
        </motion.p>

        {/* Learn More Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={cardInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            className="group inline-flex items-center space-x-3 text-black hover:text-gray-600 transition-colors duration-300"
            whileHover={{ x: 5 }}
          >
            <span className="text-lg font-medium">Explore Capability</span>
            <motion.div
              className="w-8 h-8 bg-black rounded-full flex items-center justify-center group-hover:bg-gray-800 transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Visual */}
      <motion.div 
        className={`relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={cardInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="relative group">
          {/* Main Image Container */}
          <motion.div 
            className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-black"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            {/* Background Image */}
            <motion.div
              className="absolute inset-0"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <ImageWithFallback
                src={feature.image}
                alt={feature.title}
                className="w-full h-full object-cover opacity-40"
              />
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/90"></div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-8xl opacity-20"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {feature.icon}
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute top-6 right-6 w-4 h-4 bg-white/20 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.8, 0.2]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
            />
            <motion.div
              className="absolute bottom-8 left-8 w-2 h-8 bg-white/30 rounded-full"
              animate={{
                scaleY: [1, 1.5, 1],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: index * 0.3
              }}
            />
          </motion.div>

          {/* Decorative Background */}
          <motion.div
            className="absolute -inset-4 bg-gradient-to-r from-black/5 to-transparent rounded-3xl -z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={cardInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
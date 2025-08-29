import { motion } from 'motion/react';
import { useInView } from './hooks/useScrollAnimations';

export function Footer() {
  const [footerRef, footerInView] = useInView(0.2);

  return (
    <footer ref={footerRef} className="bg-white py-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
        >
          {/* Brand */}
          <motion.div 
            className="col-span-1 md:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={footerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl text-black mb-4 tracking-tight">AI</h3>
            <p className="text-gray-600 mb-6 max-w-md">
              The future of intelligent systems that learn, adapt, and evolve with you. 
              Experience AI that understands you before you understand yourself.
            </p>
            <div className="flex space-x-4">
              {['𝕏', 'in', '@'].map((icon, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={footerInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <span className="text-sm">{icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-black mb-4">Company</h4>
            <ul className="space-y-2 text-gray-600">
              {['About', 'Careers', 'Press', 'Blog'].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={footerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                >
                  <a href="#" className="hover:text-black transition-colors">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-black mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-600">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={footerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                >
                  <a href="#" className="hover:text-black transition-colors">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={footerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2025 AI. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-gray-500 text-sm">Status:</span>
            <div className="flex items-center space-x-2">
              <motion.div 
                className="w-2 h-2 bg-emerald-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-emerald-600 text-sm">Development Active</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
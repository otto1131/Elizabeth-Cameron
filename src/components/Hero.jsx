import { ArrowDown, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-12"
      style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #B8E8DC 50%, #F5E6D3 100%)' }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-sunny-yellow/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-coral-pink/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-warm-beige/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
              <BookOpen className="w-4 h-4 text-sunny-yellow" />
              <span className="text-sm font-medium text-gray-800">New Release</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight text-gray-900">
              <span className="block">Welcome to the</span>
              <span className="block text-sunny-yellow">World of</span>
              <span className="block mt-2">Teddy Bear Dreams</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg mx-auto lg:mx-0">
              A tender, illustrated story about love, dreams, and the legacy we leave for those we cherish most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#book" className="bg-sunny-yellow text-gray-900 font-semibold px-8 py-3 rounded-full hover:bg-sunny-yellow/90 hover:-translate-y-0.5 transition-all duration-300 shadow-lg inline-flex items-center justify-center gap-2">
                Explore the Book
                <ArrowDown className="w-4 h-4" />
              </a>
              <a href="#about" className="bg-mint-green text-gray-900 font-medium px-8 py-3 rounded-full hover:bg-mint-green/90 hover:-translate-y-0.5 transition-all duration-300 shadow-md inline-flex items-center justify-center">
                Meet the Author
              </a>
            </div>
          </motion.div>

          {/* Right Side: Book Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative group">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-white/40 blur-xl rounded-3xl transform rotate-3 scale-105 group-hover:scale-110 transition-transform duration-500" />
              
              {/* Image Container */}
              <div className="relative bg-warm-beige/50 backdrop-blur-sm rounded-2xl p-3 shadow-2xl border border-white/40 max-w-sm mx-auto">
                <img 
                  src="/BOOK.jpg" 
                  alt="Teddy Bear Dreams Book Cover" 
                  className="rounded-xl w-full h-auto object-cover shadow-inner"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-coral-pink text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                ✨
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a 
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowDown className="w-8 h-8 opacity-60" />
      </motion.a>
    </section>
  );
}
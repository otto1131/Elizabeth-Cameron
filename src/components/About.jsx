import { motion } from 'framer-motion';
import { Palette, PenTool, Heart } from 'lucide-react';
import { author } from '../data';

export default function About() {
  const features = [
    { 
      icon: Palette, 
      title: "Artist", 
      desc: "Hand-illustrating every page with watercolor warmth",
      color: "bg-coral-pink/20 text-coral-pink"
    },
    { 
      icon: PenTool, 
      title: "Writer", 
      desc: "Crafting rhyming stories that dance off the page",
      color: "bg-sunny-yellow/20 text-yellow-700"
    },
    { 
      icon: Heart, 
      title: "Mother", 
      desc: "Writing from a place of deep, generational love",
      color: "bg-mint-green/20 text-mint-green"
    }
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #B8E8DC 50%, #F5E6D3 100%)' }}
    >
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-coral-pink text-sm font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-4 h-4" />
            Author's Heart
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3">
            About Elizabeth
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-coral-pink to-sunny-yellow mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          
          {/* Author Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-white/40 blur-2xl rounded-3xl transform rotate-3" />
              
              {/* Photo Container */}
              <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl p-3 shadow-2xl border border-white/50 max-w-md w-full">
                <div className="bg-gradient-to-br from-mint-green to-traditional-blue rounded-xl aspect-square flex flex-col items-center justify-center p-8 text-center">
                  <div className="text-8xl mb-6">👩‍🎨</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{author.name}</h3>
                  <p className="text-white/90 font-medium">Author & Illustrator</p>
                  <p className="text-xs text-white/70 mt-4">Add author-photo.jpg to /public/</p>
                </div>
              </div>
              
              {/* Decorative badge */}
              <div className="absolute -bottom-4 -right-4 bg-sunny-yellow text-gray-900 px-5 py-2.5 rounded-full font-bold shadow-lg">
                Est. 2019
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-xl border border-white/50">
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                My children inspired me to write and illustrate this story as something they can pass on to their children and grandchildren and leave a legacy of how much I love them. I am an artist and a writer. I want to give my girls something they can be proud of because they are the inspiration for this book.
              </p>
              
              {/* Feature cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`${feature.color} rounded-xl p-5 text-center backdrop-blur-sm border border-white/40 shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <feature.icon className="w-8 h-8 mx-auto mb-3" />
                    <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-700">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 bg-sunny-yellow hover:bg-sunny-yellow/90 text-gray-900 font-semibold px-8 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
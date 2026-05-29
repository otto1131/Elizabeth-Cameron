import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle, MapPin } from 'lucide-react';
import { author } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState({ status: 'idle', message: '' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState({ status: 'success', message: 'Thank you! I\'ll be in touch soon. 🧸' });
    setTimeout(() => setFormState({ status: 'idle', message: '' }), 5000);
  };

  return (
    <section 
      id="contact" 
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #B8E8DC 50%, #F5E6D3 100%)' }}
    >
      {/* Edge Blending - Top */}
      <div 
        className="absolute top-0 left-0 right-0 h-16 pointer-events-none z-0"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(245, 230, 211, 0.3))'
        }}
      />
      
      {/* Edge Blending - Bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(245, 230, 211, 0.3), rgba(245, 230, 211, 1))'
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm text-gray-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 shadow-sm">
            <Mail className="w-4 h-4 text-coral-pink" />
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-gray-700">
            For book signings, school visits, or just to share your child's dream story
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 shadow-2xl border border-white/60"
          >
            {formState.status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="bg-mint-green/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-mint-green" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Message Sent!</h3>
                <p className="text-gray-600">{formState.message}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name <span className="text-coral-pink">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white/90 focus:ring-2 focus:ring-sunny-yellow focus:border-transparent transition-all outline-none"
                    placeholder="Enter your name..."
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-coral-pink">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white/90 focus:ring-2 focus:ring-sunny-yellow focus:border-transparent transition-all outline-none"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject <span className="text-coral-pink">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white/90 focus:ring-2 focus:ring-sunny-yellow focus:border-transparent transition-all outline-none"
                    placeholder="How can I help?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Message <span className="text-coral-pink">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white/90 focus:ring-2 focus:ring-sunny-yellow focus:border-transparent transition-all outline-none resize-none"
                    placeholder="Tell me your story..."
                  />
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-sunny-yellow hover:bg-sunny-yellow/90 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Send Message 
                  <Send className="w-5 h-5" />
                </button>
                
                <p className="text-xs text-gray-500 text-center">
                  I typically respond within 2-3 business days
                </p>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Direct Contact */}
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/60">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Direct Contact</h3>
              <div className="space-y-5">
                <a
                  href={`mailto:${author.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-warm-beige/50 hover:bg-warm-beige/80 transition-colors group"
                >
                  <div className="bg-mint-green/20 p-3 rounded-full group-hover:bg-mint-green/30 transition-colors">
                    <Mail className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Email</p>
                    <p className="font-semibold text-gray-900 group-hover:text-sunny-yellow transition-colors">
                      {author.email}
                    </p>
                  </div>
                </a>
                
                <a
                  href={`tel:${author.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-warm-beige/50 hover:bg-warm-beige/80 transition-colors group"
                >
                  <div className="bg-coral-pink/20 p-3 rounded-full group-hover:bg-coral-pink/30 transition-colors">
                    <Phone className="w-6 h-6 text-gray-800" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Phone</p>
                    <p className="font-semibold text-gray-900 group-hover:text-coral-pink transition-colors">
                      {author.phone}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Fun Note */}
            <div className="bg-gradient-to-r from-coral-pink/20 to-mint-green/20 backdrop-blur-sm rounded-3xl p-8 border border-white/60 shadow-lg">
              <p className="text-gray-800 italic text-center text-lg">
                "Every story begins with a dream. What will your child dream tonight?"
                <span className="block font-bold mt-3 text-gray-900">— Elizabeth Cameron</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
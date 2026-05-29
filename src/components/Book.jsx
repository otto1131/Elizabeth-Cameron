import React from 'react'
import { BookOpen, ShoppingCart, Eye } from 'lucide-react';

const Book = () => {
  const amazonLink = "https://www.amazon.com/TEDDY-BEAR-DREAMS-DISCOVERING-YOURSELF/dp/1641113472";

  return (
    // ✅ Added the same gradient background as the Hero section
    <section 
      id="book" 
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #B8E8DC 50%, #F5E6D3 100%)' }}
    >
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-sm text-gray-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-sm">
            <svg className="w-3 h-3 text-sunny-yellow" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            New Release
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-4">Teddy Bear Dreams</h2>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">A Heartwarming Tale of Love, Imagination & Legacy</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center max-w-6xl mx-auto">
          
          {/* Book Cover */}
          <div className="lg:w-2/5 flex justify-center">
            <div className="relative group">
              {/* Image Container with Shadow and Border */}
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-3 shadow-2xl border border-white/50 max-w-sm mx-auto transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="/BOOK.jpg" 
                  alt="Teddy Bear Dreams Book Cover" 
                  className="rounded-xl w-full h-auto object-cover shadow-inner"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-coral-pink text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                
              </div>
            </div>
          </div>

          {/* Book Description */}
          <div className="lg:w-3/5">
            {/* Description Content */}
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                In the soft glow of moonlight, a little girl whispers her biggest dreams to her beloved teddy bear. What begins as a bedtime ritual becomes a magical journey through starlit skies, whispering forests, and oceans of possibility.
              </p>
              <p>
                "Teddy Bear Dreams" is more than a children's book—it's a timeless keepsake. Illustrated with Elizabeth Cameron's tender, whimsical art, each page invites young readers to believe in their own magic while feeling the enduring warmth of a parent's love. Perfect for bedtime stories, gift-giving, or building a family library that celebrates imagination, connection, and the dreams we pass from one generation to the next.
              </p>
            </div>

            {/* Buttons - Linking to Amazon */}
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href={amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sunny-yellow hover:bg-sunny-yellow/90 text-gray-900 font-semibold py-3 px-8 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                <ShoppingCart className="w-4 h-4" />
                Pre-order Now
              </a>
              <a
                href={amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/80 text-gray-800 font-semibold py-3 px-8 rounded-full transition-all shadow-md border border-gray-100 hover:-translate-y-1"
              >
                <Eye className="w-4 h-4" />
                Read Preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Book
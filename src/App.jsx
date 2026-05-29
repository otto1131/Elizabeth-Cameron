import React, { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Book from './components/Book'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="#" className="text-2xl font-bold font-quicksand">
              <span className="text-sky-blue">Elizabeth</span>
              <span className="text-coral-pink"> Cameron</span>
            </a>
            <div className="hidden md:flex gap-8">
              {['Home', 'About', 'Book', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-coral-pink font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <a
              href="#book"
              className="bg-sunny-yellow hover:bg-bright-yellow text-gray-800 font-semibold px-6 py-2 rounded-full transition-all hover:scale-105 shadow-md"
            >
              Get the Book
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Book />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
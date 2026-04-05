import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Menu as MenuIcon, X, Instagram, Facebook, MapPin, Phone, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Find Us', href: '#location' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group"
        >
          <div className="bg-coffee-800 p-2 rounded-full text-coffee-50 group-hover:bg-coffee-700 transition-colors">
            <Coffee size={20} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-coffee-900">BREW HAVEN</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-coffee-800 hover:text-coffee-600 transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-coffee-900 text-coffee-50 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-coffee-800 transition-all shadow-md hover:shadow-lg"
          >
            Order Now
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-coffee-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-coffee-50 border-b border-coffee-200 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-coffee-800"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-coffee-900 text-coffee-50 px-6 py-3 rounded-xl text-center font-semibold">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
          alt="Coffee shop interior" 
          className="w-full h-full object-cover brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/40 via-transparent to-coffee-50"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block text-coffee-100 font-display font-medium tracking-widest uppercase text-sm mb-4"
        >
          Koregaon Park, Pune
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-6"
        >
          Crafted Coffee, <br />
          <span className="italic">Cozy Moments</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-coffee-50/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
        >
          Experience the art of slow-brewed coffee in the heart of Pune. Your sanctuary for premium beans and artisanal bakes.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#menu" className="bg-coffee-100 text-coffee-900 px-8 py-4 rounded-full font-bold hover:bg-white transition-all shadow-xl">
            Explore Menu
          </a>
          <a href="#location" className="bg-transparent border-2 border-coffee-100 text-coffee-100 px-8 py-4 rounded-full font-bold hover:bg-coffee-100/10 transition-all backdrop-blur-sm">
            Visit Us
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-coffee-300"
      >
        <div className="w-6 h-10 border-2 border-coffee-300 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-coffee-300 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

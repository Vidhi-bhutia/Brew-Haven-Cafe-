import { Navbar, Hero } from './components/Navigation';
import { FeaturedMenu, FullMenu } from './components/Menu';
import { About, Testimonials, Location, Footer } from './components/Sections';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-coffee-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <FeaturedMenu />
        <About />
        <FullMenu />
        <Testimonials />
        <Location />
      </main>

      <Footer />
    </div>
  );
}

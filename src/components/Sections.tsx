import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Quote, MapPin, Phone, Clock, Instagram, Facebook, Twitter, Coffee, Star } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1000&auto=format&fit=crop" 
                alt="Barista at work" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-coffee-200 rounded-full -z-0 blur-3xl opacity-60"></div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-coffee-300 rounded-full -z-0 blur-3xl opacity-40"></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -left-6 bg-white p-8 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <p className="text-4xl font-serif text-coffee-900 mb-1">5+</p>
              <p className="text-coffee-600 text-sm font-medium uppercase tracking-wider">Years of Brewing</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-coffee-500 font-display font-semibold tracking-widest uppercase text-xs mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-coffee-900 mb-8 leading-tight">
              Where Every Bean <br />
              <span className="italic text-coffee-600">Tells a Story</span>
            </h2>
            <div className="space-y-6 text-coffee-800 text-lg font-light leading-relaxed">
              <p>
                Brew Haven started with a simple dream: to create a space in Koregaon Park that feels like a warm hug. We believe that coffee is more than just a caffeine kick—it's a ritual, a conversation starter, and a moment of peace in a busy day.
              </p>
              <p>
                Our beans are ethically sourced from the finest estates in Chikmagalur and roasted in small batches to preserve their unique flavor profiles. Whether you're here for a quick espresso or a long afternoon with a book, we've crafted every detail to make your stay memorable.
              </p>
            </div>
            <button className="mt-10 flex items-center gap-2 text-coffee-900 font-bold group">
              Learn more about our process
              <motion.span 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-coffee-950 text-coffee-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">What Our Guests Say</h2>
          <p className="text-coffee-300 max-w-xl mx-auto">Real stories from the people who make Brew Haven special.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-coffee-900/50 p-8 rounded-3xl border border-coffee-800 relative"
            >
              <Quote className="absolute top-6 right-8 text-coffee-700" size={40} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < t.rating ? "fill-coffee-400 text-coffee-400" : "text-coffee-800"} />
                ))}
              </div>
              <p className="text-lg mb-8 italic font-light leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-coffee-700" />
                <div>
                  <h4 className="font-bold text-coffee-100">{t.name}</h4>
                  <p className="text-coffee-500 text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Location = () => {
  return (
    <section id="location" className="py-24 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-serif text-coffee-900 mb-8">Visit Our Sanctuary</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-coffee-200 p-3 rounded-2xl text-coffee-800">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Location</h4>
                  <p className="text-coffee-700">Lane 7, Koregaon Park, <br />Pune, Maharashtra 411001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-coffee-200 p-3 rounded-2xl text-coffee-800">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Opening Hours</h4>
                  <p className="text-coffee-700">Mon - Fri: 8:00 AM - 10:00 PM</p>
                  <p className="text-coffee-700">Sat - Sun: 7:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-coffee-200 p-3 rounded-2xl text-coffee-800">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Contact</h4>
                  <p className="text-coffee-700">+91 98765 43210</p>
                  <p className="text-coffee-700">hello@brewhaven.in</p>
                </div>
              </div>
            </div>
            <div className="mt-12 flex gap-4">
              <button className="bg-coffee-900 text-coffee-50 px-8 py-4 rounded-full font-bold shadow-lg">Get Directions</button>
              <button className="bg-white border border-coffee-200 text-coffee-900 px-8 py-4 rounded-full font-bold shadow-sm">Reserve a Table</button>
            </div>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.965045025405!2d73.89066631489288!3d18.53723398739986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c10497793d55%3A0x2f404987f2e14652!2sKoregaon%20Park%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-coffee-50 border-t border-coffee-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-coffee-800 p-2 rounded-full text-coffee-50">
                <Coffee size={20} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-coffee-900 uppercase">Brew Haven</span>
            </div>
            <p className="text-coffee-600 mb-8 font-light">
              Crafting premium coffee experiences in the heart of Pune since 2021.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-coffee-200 p-2.5 rounded-full text-coffee-800 hover:bg-coffee-900 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-coffee-200 p-2.5 rounded-full text-coffee-800 hover:bg-coffee-900 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-coffee-200 p-2.5 rounded-full text-coffee-800 hover:bg-coffee-900 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-coffee-900 mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-coffee-600 hover:text-coffee-900 transition-colors">Home</a></li>
              <li><a href="#menu" className="text-coffee-600 hover:text-coffee-900 transition-colors">Our Menu</a></li>
              <li><a href="#about" className="text-coffee-600 hover:text-coffee-900 transition-colors">Our Story</a></li>
              <li><a href="#reviews" className="text-coffee-600 hover:text-coffee-900 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-coffee-900 mb-6 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-coffee-600 hover:text-coffee-900 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-coffee-600 hover:text-coffee-900 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-coffee-600 hover:text-coffee-900 transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-coffee-900 mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-coffee-600 mb-4 text-sm">Join our brew club for exclusive offers and coffee tips.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white border border-coffee-200 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-coffee-400"
              />
              <button className="bg-coffee-900 text-coffee-50 px-4 py-2 rounded-lg font-bold">Join</button>
            </form>
          </div>
        </div>

        <div className="border-t border-coffee-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-coffee-500">
          <p>© 2026 Brew Haven Café. All rights reserved.</p>
          <p>Made with ❤️ in Pune</p>
        </div>
      </div>
    </footer>
  );
};


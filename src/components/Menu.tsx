import { motion } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import { Star } from 'lucide-react';

export const FeaturedMenu = () => {
  const featured = MENU_ITEMS.filter(item => item.featured);

  return (
    <section className="py-24 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-coffee-900 mb-4"
          >
            Our Favorites
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-coffee-400 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 shadow-lg">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="w-full bg-white text-coffee-900 py-3 rounded-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-display font-bold text-coffee-900">{item.name}</h3>
                <span className="text-coffee-600 font-bold">{item.price}</span>
              </div>
              <p className="text-coffee-700 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FullMenu = () => {
  const categories = ['Espresso', 'Cold Brews', 'Desserts', 'Snacks'];

  return (
    <section id="menu" className="py-24 bg-coffee-100/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-coffee-500 font-display font-semibold tracking-widest uppercase text-xs mb-2 block">Curated Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-coffee-900">The Brew List</h2>
        </div>

        <div className="space-y-16">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-2xl font-serif text-coffee-800 border-b border-coffee-200 pb-4 mb-8 flex items-center gap-4">
                {category}
                <span className="h-px flex-grow bg-coffee-200"></span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {MENU_ITEMS.filter(item => item.category === category).map((item) => (
                  <motion.div 
                    key={item.id}
                    whileHover={{ x: 5 }}
                    className="flex justify-between items-start group cursor-pointer"
                  >
                    <div className="flex-grow pr-4">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display font-semibold text-coffee-900 group-hover:text-coffee-600 transition-colors">{item.name}</h4>
                        {item.featured && <Star size={12} className="fill-coffee-400 text-coffee-400" />}
                      </div>
                      <p className="text-coffee-600 text-xs mt-1 italic">{item.description}</p>
                    </div>
                    <div className="text-coffee-900 font-mono font-medium">{item.price}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-coffee-900 text-coffee-50 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-coffee-800 transition-all"
          >
            Download Full PDF Menu
          </motion.button>
        </div>
      </div>
    </section>
  );
};

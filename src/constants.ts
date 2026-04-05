import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Gold Latte',
    description: 'Double shot espresso with steamed milk and a touch of honey and cinnamon.',
    price: '₹280',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop',
    featured: true,
  },
  {
    id: '2',
    name: 'Midnight Cold Brew',
    description: '18-hour slow-steeped coffee served over clear ice with a hint of orange zest.',
    price: '₹240',
    category: 'Cold Brews',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
    featured: true,
  },
  {
    id: '3',
    name: 'Pistachio Rose Croissant',
    description: 'Flaky, buttery croissant filled with pistachio cream and topped with dried rose petals.',
    price: '₹190',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop',
    featured: true,
  },
  {
    id: '4',
    name: 'Classic Cortado',
    description: 'Equal parts espresso and warm milk to reduce acidity.',
    price: '₹210',
    category: 'Espresso',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Vanilla Bean Affogato',
    description: 'Premium vanilla bean gelato drowned in a hot shot of espresso.',
    price: '₹260',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Avocado Sourdough Toast',
    description: 'Smashed avocado, cherry tomatoes, and feta on artisanal sourdough.',
    price: '₹320',
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ananya Sharma',
    role: 'Food Blogger',
    content: 'The aesthetic here is unmatched. Every corner is Instagram-worthy, and the Gold Latte is easily the best in Pune.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=ananya',
  },
  {
    id: '2',
    name: 'Rohan Mehta',
    role: 'Freelance Designer',
    content: 'My favorite spot to work from. Great WiFi, cozy seating, and the cold brew keeps me going all afternoon.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=rohan',
  },
  {
    id: '3',
    name: 'Sana Khan',
    role: 'Student',
    content: 'Affordable luxury! The desserts are heavenly, especially the Pistachio Rose Croissant. Highly recommend!',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=sana',
  }
];

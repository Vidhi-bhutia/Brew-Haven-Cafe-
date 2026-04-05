export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Espresso' | 'Cold Brews' | 'Desserts' | 'Snacks';
  image: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

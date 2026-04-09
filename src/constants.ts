import { Product, Service, TeamMember, BlogPost, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 999,
    category: 'Smartphones',
    image: 'https://picsum.photos/seed/iphone15/800/800',
    description: 'The ultimate iPhone with titanium design and A17 Pro chip.',
    specs: {
      Display: '6.1-inch Super Retina XDR',
      Chip: 'A17 Pro',
      Camera: '48MP Main | Ultra Wide | Telephoto',
      Battery: 'Up to 23 hours video playback'
    },
    rating: 4.9,
    reviews: 128,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299,
    category: 'Smartphones',
    image: 'https://picsum.photos/seed/s24ultra/800/800',
    description: 'The most powerful Galaxy yet with Galaxy AI.',
    specs: {
      Display: '6.8-inch Dynamic AMOLED 2X',
      Chip: 'Snapdragon 8 Gen 3',
      Camera: '200MP Main | 50MP Periscope',
      Battery: '5000mAh'
    },
    rating: 4.8,
    reviews: 95,
    isFeatured: true
  },
  {
    id: '3',
    name: 'AirPods Pro (2nd Gen)',
    price: 249,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/airpods/800/800',
    description: 'Rebuilt from the sound up with Active Noise Cancellation.',
    specs: {
      Audio: 'Spatial Audio with dynamic head tracking',
      Battery: 'Up to 6 hours listening time',
      Chip: 'H2 Apple Silicon'
    },
    rating: 4.7,
    reviews: 210,
    isDeal: true,
    discountPrice: 199
  },
  {
    id: '4',
    name: 'iPad Pro 12.9-inch',
    price: 1099,
    category: 'Tablets',
    image: 'https://picsum.photos/seed/ipadpro/800/800',
    description: 'Astonishing performance with M2 chip and Liquid Retina XDR display.',
    specs: {
      Display: '12.9-inch Liquid Retina XDR',
      Chip: 'Apple M2',
      Storage: '128GB to 2TB'
    },
    rating: 4.9,
    reviews: 78
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Screen Replacement',
    description: 'Fast and reliable screen repairs for all major smartphone brands.',
    icon: 'Smartphone',
    price: 'From $79'
  },
  {
    id: '2',
    title: 'Battery Replacement',
    description: 'Give your phone a new life with our genuine battery replacements.',
    icon: 'Battery',
    price: 'From $49'
  },
  {
    id: '3',
    title: 'Data Transfer',
    description: 'Securely move your photos, contacts, and apps to your new device.',
    icon: 'Database',
    price: '$29'
  },
  {
    id: '4',
    title: 'Phone Unlocking',
    description: 'Unlock your phone to use with any carrier worldwide.',
    icon: 'LockOpen',
    price: 'From $19'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Founder & CEO',
    image: 'https://picsum.photos/seed/alex/400/400',
    bio: 'Tech enthusiast with 15 years of experience in the mobile industry.'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Lead Technician',
    image: 'https://picsum.photos/seed/sarah/400/400',
    bio: 'Expert in micro-soldering and complex hardware repairs.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top 5 Smartphone Features of 2024',
    excerpt: 'Discover the most innovative features that are changing the way we use our phones.',
    category: 'Tech News',
    date: 'March 15, 2024',
    author: 'Alex Johnson',
    image: 'https://picsum.photos/seed/blog1/800/400'
  },
  {
    id: '2',
    title: 'How to Extend Your Battery Life',
    excerpt: 'Simple tips and tricks to keep your phone running longer throughout the day.',
    category: 'Tutorials',
    date: 'March 10, 2024',
    author: 'Sarah Chen',
    image: 'https://picsum.photos/seed/blog2/800/400'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael R.',
    content: 'Phonix fixed my shattered screen in less than an hour. Amazing service!',
    rating: 5,
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: '2',
    name: 'Jessica L.',
    content: 'The best place to buy accessories. Great selection and prices.',
    rating: 5,
    avatar: 'https://picsum.photos/seed/user2/100/100'
  }
];

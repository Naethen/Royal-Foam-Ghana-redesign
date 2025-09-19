import { Product, Category, BlogPost } from '@/types'

export const categories: Category[] = [
  {
    id: '1',
    name: 'Sofas',
    slug: 'sofas',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    productCount: 24
  },
  {
    id: '2',
    name: 'Chairs',
    slug: 'chairs',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500',
    productCount: 18
  },
  {
    id: '3',
    name: 'Tables',
    slug: 'tables',
    image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=500',
    productCount: 15
  },
  {
    id: '4',
    name: 'Beds',
    slug: 'beds',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500',
    productCount: 12
  },
  {
    id: '5',
    name: 'Storage',
    slug: 'storage',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
    productCount: 20
  },
  {
    id: '6',
    name: 'Lighting',
    slug: 'lighting',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    productCount: 16
  }
]

export const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Royal Comfort Sofa',
    category: 'Sofas',
    price: 2500,
    originalPrice: 3000,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    description: 'Luxurious 3-seater sofa with premium foam cushioning and elegant fabric upholstery.',
    inStock: true,
    featured: true,
    discount: 17
  },
  {
    id: '2',
    name: 'Executive Office Chair',
    category: 'Chairs',
    price: 800,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
    description: 'Ergonomic office chair with lumbar support and adjustable height.',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Modern Dining Table',
    category: 'Tables',
    price: 1200,
    originalPrice: 1400,
    image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800',
    description: 'Solid wood dining table that seats 6 people comfortably.',
    inStock: true,
    featured: true,
    discount: 14
  },
  {
    id: '4',
    name: 'Queen Size Bed Frame',
    category: 'Beds',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Elegant queen size bed frame with upholstered headboard.',
    inStock: false,
    featured: true
  }
]

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Creating the Perfect Living Room',
    excerpt: 'Discover how to arrange your furniture for maximum comfort and style.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    author: 'Royal Foam Team',
    date: '2024-01-15',
    category: 'Design Tips',
    slug: 'creating-perfect-living-room'
  },
  {
    id: '2',
    title: 'Choosing the Right Mattress',
    excerpt: 'A comprehensive guide to selecting the perfect mattress for your needs.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600',
    author: 'Sleep Expert',
    date: '2024-01-10',
    category: 'Sleep Health',
    slug: 'choosing-right-mattress'
  },
  {
    id: '3',
    title: 'Office Furniture Trends 2024',
    excerpt: 'Latest trends in office furniture design and ergonomics.',
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600',
    author: 'Design Team',
    date: '2024-01-05',
    category: 'Trends',
    slug: 'office-furniture-trends-2024'
  }
]

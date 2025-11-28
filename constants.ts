import { Product, Testimonial, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "AquaFlex Daily Comfort",
    category: "Daily",
    price: 35.00,
    image: "https://picsum.photos/id/400/600/600",
    description: "Experience breathable luxury with our flagship daily lenses.",
    rating: 4.9,
    reviews: 128,
    features: ["Hydration Lock", "UV Blocking", "Feather-Lite"],
    isNew: true
  },
  {
    id: 2,
    name: "Visionique Air Monthly",
    category: "Monthly",
    price: 45.00,
    image: "https://picsum.photos/id/338/600/600",
    description: "Extended wear comfort for the modern professional.",
    rating: 4.8,
    reviews: 95,
    features: ["30-Day Wear", "High Oxygen", "Silicone Hydrogel"]
  },
  {
    id: 3,
    name: "ChromaView Hazel",
    category: "Colored",
    price: 28.00,
    image: "https://picsum.photos/id/64/600/600",
    description: "Enhance your natural eye color with subtle hazel tones.",
    rating: 4.7,
    reviews: 210,
    features: ["Natural Blend", "Moisture Seal", "Daily Disposable"],
    colors: ["Hazel", "Grey", "Blue", "Green"]
  },
  {
    id: 4,
    name: "Toric Precision Pro",
    category: "Toric",
    price: 55.00,
    image: "https://picsum.photos/id/250/600/600",
    description: "Stable vision correction for astigmatism.",
    rating: 4.9,
    reviews: 64,
    features: ["Stabilization Tech", "Clear Vision", "All-Day Comfort"]
  },
  {
    id: 5,
    name: "Lumina Blue Tint",
    category: "Fashion",
    price: 25.00,
    image: "https://picsum.photos/id/450/600/600",
    description: "A soft blue tint for a striking look.",
    rating: 4.6,
    reviews: 88,
    features: ["Vibrant Color", "Comfort Edge", "UV Defense"],
    colors: ["Ice Blue", "Deep Sea"]
  },
  {
    id: 6,
    name: "HydraMax Sensitive",
    category: "Daily",
    price: 38.00,
    image: "https://picsum.photos/id/445/600/600",
    description: "Specially designed for sensitive dry eyes.",
    rating: 5.0,
    reviews: 42,
    features: ["Hypoallergenic", "Extra Moisture", "Ultra Thin"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Architect",
    content: "The most comfortable lenses I've ever worn. I forget they are even there.",
    avatar: "https://picsum.photos/id/65/100/100"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Software Engineer",
    content: "Working on screens all day used to hurt. AquaFlex changed my life.",
    avatar: "https://picsum.photos/id/91/100/100"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "The Science of Hydration",
    excerpt: "How our new AquaFlex technology mimics natural tears.",
    image: "https://picsum.photos/id/12/400/250",
    date: "Oct 12, 2023"
  },
  {
    id: 2,
    title: "Choosing the Right Color",
    excerpt: "A guide to matching lens colors with your skin tone.",
    image: "https://picsum.photos/id/21/400/250",
    date: "Sep 28, 2023"
  },
  {
    id: 3,
    title: "Eye Care 101",
    excerpt: "Daily routines to keep your vision sharp and healthy.",
    image: "https://picsum.photos/id/39/400/250",
    date: "Sep 15, 2023"
  }
];

import { Injectable } from '@angular/core';
import { Product, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    { id: 1, name: 'Mechanical Keyboard', category: 'Electronics', price: 149, rating: 4.8, stock: 23, emoji: '⌨️', description: 'TKL layout, Cherry MX switches, RGB backlight. Perfect for coders who want tactile feedback.', tags: ['keyboard', 'typing', 'rgb', 'mechanical'] },
    { id: 2, name: 'Ergonomic Chair', category: 'Furniture', price: 389, rating: 4.5, stock: 8, emoji: '🪑', description: 'Lumbar support, adjustable armrests, breathable mesh. Designed for 8-hour coding sessions.', tags: ['chair', 'ergonomic', 'office', 'comfort'] },
    { id: 3, name: 'USB-C Hub', category: 'Electronics', price: 59, rating: 4.3, stock: 47, emoji: '🔌', description: '7-in-1 hub: HDMI 4K, 3x USB-A, SD card, ethernet, 100W PD. Essential for MacBook users.', tags: ['hub', 'usb-c', 'hdmi', 'ethernet'] },
    { id: 4, name: 'Monitor Light', category: 'Accessories', price: 79, rating: 4.7, stock: 15, emoji: '💡', description: 'Clip-on LED bar, auto dimming, USB powered. Reduces eye strain during late-night coding.', tags: ['light', 'monitor', 'led', 'eye-care'] },
    { id: 5, name: 'Laptop Stand', category: 'Accessories', price: 45, rating: 4.4, stock: 31, emoji: '🖥️', description: 'Aluminum adjustable stand, 6 heights. Improves posture and prevents neck strain.', tags: ['stand', 'laptop', 'aluminum', 'posture'] },
    { id: 6, name: 'Noise-Cancel Headphones', category: 'Electronics', price: 299, rating: 4.9, stock: 12, emoji: '🎧', description: 'ANC, 30hr battery, foldable. Industry-leading noise cancellation for deep focus.', tags: ['headphones', 'anc', 'audio', 'focus'] },
    { id: 7, name: 'Webcam 4K', category: 'Electronics', price: 119, rating: 4.6, stock: 19, emoji: '📷', description: '4K 30fps webcam with autofocus and built-in ring light. Look professional in every call.', tags: ['webcam', '4k', 'video', 'streaming'] },
    { id: 8, name: 'Desk Mat XL', category: 'Accessories', price: 35, rating: 4.2, stock: 55, emoji: '🖱️', description: 'Extended 90x40cm desk mat with stitched edges and non-slip base.', tags: ['deskmat', 'mousepad', 'xl', 'setup'] }
  ];

  constructor() { }

  getAllProducts(): Product[] {
    return this.products;
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.products;
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some(tag => tag.includes(q))
    );
  }

  filterByCategory(category: Category): Product[] {
    if (category === 'All') return this.products;
    return this.products.filter(p => p.category === category);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getCategories(): string[] {
    const categorySet = new Set<string>(this.products.map(p => p.category));
    return ['All', ...Array.from(categorySet)];
  }

  getStats(): { total: number; avgPrice: number; inStock: number } {
    const inStock = this.products.filter(p => p.stock > 0).length;
    const avgPrice = Math.round(
      this.products.reduce((sum, p) => sum + p.price, 0) / this.products.length
    );
    return { total: this.products.length, avgPrice, inStock };
  }
}
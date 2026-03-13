import { Component, OnInit, OnDestroy } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit, OnDestroy {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  activeCategory: string = 'All';
  categories: string[] = [];
  searchTerm: string = '';
  stats = { total: 0, avgPrice: 0, inStock: 0 };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.products = this.productService.getAllProducts();
    this.filteredProducts = [...this.products];
    this.categories = this.productService.getCategories();
    this.stats = this.productService.getStats();
  }

  ngOnDestroy(): void {
    console.log('ProductListComponent destroyed');
  }

  onSearch(query: string): void {
    this.searchTerm = query;
    this.applyFilters();
  }

  onCategoryChange(category: string): void {
    this.activeCategory = category;
    this.applyFilters();
  }

  onProductSelected(product: Product): void {
    this.selectedProduct = this.selectedProduct?.id === product.id ? null : product;
  }

  onDetailClosed(): void {
    this.selectedProduct = null;
  }

  private applyFilters(): void {
    let results = this.productService.searchProducts(this.searchTerm);
    if (this.activeCategory !== 'All') {
      results = results.filter(p => p.category === this.activeCategory);
    }
    this.filteredProducts = results;
    if (this.selectedProduct && !results.find(p => p.id === this.selectedProduct!.id)) {
      this.selectedProduct = null;
    }
  }

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }
}
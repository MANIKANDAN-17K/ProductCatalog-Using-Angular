import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent implements OnChanges {

  @Input() product!: Product;
  @Input() isSelected: boolean = false;
  @Output() productSelected = new EventEmitter<Product>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      console.log('Product input changed:', changes['product'].currentValue);
    }
  }

  onCardClick(): void {
    this.productSelected.emit(this.product);
  }

  getStars(rating: number): string {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  getStockStatus(): 'in-stock' | 'low-stock' | 'out-of-stock' {
    if (this.product.stock === 0) return 'out-of-stock';
    if (this.product.stock <= 10) return 'low-stock';
    return 'in-stock';
  }
}
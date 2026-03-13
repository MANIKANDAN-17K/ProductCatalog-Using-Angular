import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {

  @Input() product!: Product;
  @Output() closed = new EventEmitter<void>();

  quantity: number = 1;
  addedToCart: boolean = false;

  ngOnInit(): void {
    this.quantity = 1;
    this.addedToCart = false;
  }

  onClose(): void {
    this.closed.emit();
  }

  increaseQty(): void {
    if (this.quantity < this.product.stock) this.quantity++;
  }

  decreaseQty(): void {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart(): void {
    this.addedToCart = true;
  }

  get totalPrice(): number {
    return this.product.price * this.quantity;
  }
}
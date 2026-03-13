import { Component, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent implements OnInit, OnDestroy {

  searchTerm: string = '';

  @Output() searchChanged = new EventEmitter<string>();

  ngOnInit(): void {
    console.log('SearchBarComponent initialized');
  }

  ngOnDestroy(): void {
    console.log('SearchBarComponent destroyed');
  }

  onInput(): void {
    this.searchChanged.emit(this.searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchChanged.emit('');
  }
}
# 🛍️ Product Catalog — Angular Learning Project

A hands-on Angular 17 app covering all core concepts: components, services, data binding, directives, lifecycle hooks, and TypeScript fundamentals.

---

## 📁 Project Structure

```
product-catalog/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── product.model.ts               # TypeScript interface + type alias
│   │   ├── services/
│   │   │   ├── product.service.ts             # @Injectable shared logic (DI)
│   │   │   └── product.service.spec.ts        # Unit tests
│   │   ├── components/
│   │   │   ├── search-bar/                    # [(ngModel)], @Output EventEmitter
│   │   │   ├── product-card/                  # @Input, @Output, ngOnChanges, [ngClass]
│   │   │   ├── product-detail/                # ngOnInit, getters, *ngFor, [disabled]
│   │   │   └── product-list/                  # Smart container, DI, *ngFor trackBy
│   │   ├── app.component.ts                   # Root component
│   │   └── app.module.ts                      # NgModule — registers everything
│   ├── environments/
│   │   ├── environment.ts                     # Dev config
│   │   └── environment.prod.ts                # Prod config
│   ├── index.html                             # Single HTML page (SPA entry point)
│   ├── main.ts                                # App bootstrap
│   └── styles.css                             # Global styles
├── angular.json                               # Angular CLI config
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

```bash
# 1. Install Angular CLI globally (once)
npm install -g @angular/cli

# 2. Clone the repo
git clone https://github.com/your-username/product-catalog.git
cd product-catalog

# 3. Install dependencies
npm install

# 4. Start the dev server
ng serve

# 5. Open in browser
# http://localhost:4200
```

---

## ✨ Features

- 🔍 **Live search** — filters products by name, category, or tag as you type
- 🗂️ **Category filter** — filter by Electronics, Furniture, Accessories
- 🃏 **Product cards** — responsive grid with stock status badges
- 📋 **Product detail modal** — click any card to see full details
- 🛒 **Add to cart** — quantity selector with total price calculation
- 📊 **Stats bar** — live count of showing/total products and average price

---

## 🎯 Angular Concepts Covered

### TypeScript

| Concept | Where Used |
|---|---|
| Interface | `product.model.ts` — `Product` interface |
| Type alias | `product.model.ts` — `Category` union type |
| Generics | `product.service.ts` — `Set<string>`, `EventEmitter<Product>` |
| Union types | `product-card.component.ts` — `'in-stock' \| 'low-stock' \| 'out-of-stock'` |
| Access modifiers | `product-list.component.ts` — `private productService` |
| Non-null assertion | `product-list.component.html` — `[product]="selectedProduct!"` |

### Component Communication

| Pattern | Syntax | Used In |
|---|---|---|
| Parent → Child | `@Input()` + `[property]="value"` | `product-card`, `product-detail` |
| Child → Parent | `@Output()` + `EventEmitter` | `search-bar`, `product-card`, `product-detail` |

### Data Binding

| Syntax | Type | Example |
|---|---|---|
| `{{ value }}` | Interpolation | `{{ product.name }}` |
| `[property]="val"` | Property binding | `[disabled]="qty <= 1"` |
| `(event)="method()"` | Event binding | `(click)="onCardClick()"` |
| `[(ngModel)]="prop"` | Two-way binding | `[(ngModel)]="searchTerm"` |

### Directives

| Directive | Purpose | Used In |
|---|---|---|
| `*ngFor` | Loop over arrays | Product grid, category buttons, tags |
| `*ngIf` | Conditionally show/hide | Detail panel, empty state, clear button |
| `[ngClass]` | Apply CSS classes dynamically | Stock badge colors |
| `[class.x]` | Toggle a single CSS class | `[class.selected]="isSelected"` |
| `trackBy` | Performance hint for `*ngFor` | Product grid |

### Lifecycle Hooks

| Hook | When It Runs | Used In |
|---|---|---|
| `ngOnInit` | Once after component is created | All components |
| `ngOnChanges` | Every time an `@Input` changes | `product-card` |
| `ngOnDestroy` | When component is removed from DOM | `search-bar`, `product-list` |

---

## 🧠 Key Mental Models

```
ngOnInit       ≈  React useEffect(() => {}, [])      → runs once on mount
ngOnDestroy    ≈  React useEffect cleanup function   → runs on unmount
ngOnChanges    ≈  React useEffect(() => {}, [prop])  → runs when input changes
Services       ≈  React Context + custom hooks       → shared logic via DI
*ngIf          ≠  display: none                      → actually removes from DOM
```

> **Everything is a class in Angular.**
> Components, Services, Modules — all TypeScript classes with decorators.

---

## 🧪 Running Tests

```bash
# Run unit tests (Karma + Jasmine)
ng test

# Run tests once (CI mode)
ng test --watch=false
```

Tests are in `*.spec.ts` files next to each component/service.

---

## 🏗️ Generating More Code with the CLI

```bash
# New component
ng generate component components/cart
# Shorthand
ng g c components/navbar

# New service
ng generate service services/cart
ng g s services/auth

# New pipe
ng generate pipe pipes/currency-format

# New interface
ng generate interface models/cart
```

---

## 🔨 Build for Production

```bash
ng build
# Output goes to /dist/product-catalog
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `@angular/core` | ^17.0.0 | Core Angular framework |
| `@angular/forms` | ^17.0.0 | `FormsModule` — required for `[(ngModel)]` |
| `@angular/platform-browser` | ^17.0.0 | Browser DOM support |
| `rxjs` | ~7.8.0 | Reactive programming (Observables) |
| `zone.js` | ~0.14.2 | Change detection |
| `typescript` | ~5.2.2 | TypeScript compiler |

---

## 📚 Further Learning

- [Angular Official Docs](https://angular.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [RxJS Documentation](https://rxjs.dev/guide/overview)

---

## 📄 License

MIT
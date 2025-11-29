import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import { Plus } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  formatPrice: (price: number) => string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart, onProductClick, formatPrice }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-12">
        <h3 className="font-serif text-3xl text-stone-800 mb-6">Curated Collections</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id 
                  ? 'text-stone-900 border-b border-stone-900' 
                  : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="group relative bg-white pb-4 transition-shadow hover:shadow-lg">
            <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4 cursor-pointer" onClick={() => onProductClick(product)}>
               {product.isNew && (
                <span className="absolute top-3 left-3 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-widest font-bold z-10">
                  New Arrival
                </span>
              )}
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Quick Add Overlay (Stops propagation to avoid opening detail view) */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-rose-400 hover:text-white p-3 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                aria-label="Add to cart"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="px-2 text-center cursor-pointer" onClick={() => onProductClick(product)}>
              <h4 className="font-serif text-lg text-stone-800 mb-1 hover:text-rose-500 transition-colors">{product.name}</h4>
              <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">{product.category.replace('-', ' ')}</p>
              <p className="font-sans text-stone-900">{formatPrice(product.price)} / ea</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

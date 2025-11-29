import React, { useState } from 'react';
import { Product } from '../types';
import { 
  ArrowLeft, 
  Star, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Minus, 
  Plus, 
  Heart, 
  Share2, 
  Info,
  CreditCard
} from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  formatPrice: (price: number) => string;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, 
  onBack, 
  onAddToCart, 
  onBuyNow,
  formatPrice 
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlist, setIsWishlist] = useState(false);

  // Mock data for display purposes
  const shippingCost = product.price > 50 ? 0 : 3.50;
  const rating = 4.8;
  const reviewCount = Math.floor(Math.random() * 200) + 20;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  const handleIncrement = () => setQuantity(q => Math.min(q + 1, 10));
  const handleDecrement = () => setQuantity(q => Math.max(q - 1, 1));

  return (
    <div className="bg-stone-50 min-h-screen pb-12 animate-fade-in">
      {/* Breadcrumb / Back Navigation */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-stone-500">
          <button onClick={onBack} className="hover:text-rose-500 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <span>/</span>
          <span className="capitalize">{product.category.replace('-', ' ')}</span>
          <span>/</span>
          <span className="text-stone-900 font-medium truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-2 rounded-sm shadow-sm border border-stone-100 aspect-[3/4] overflow-hidden group">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          {/* Thumbnails placeholder */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[product.image, ...Array(3).fill(product.image)].map((img, i) => (
              <button key={i} className={`w-20 h-20 flex-shrink-0 border-2 ${i === 0 ? 'border-rose-400' : 'border-transparent hover:border-stone-300'} rounded-sm overflow-hidden`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Middle Column: Product Info */}
        <div className="lg:col-span-2 flex flex-col lg:flex-row gap-8">
          
          {/* Details */}
          <div className="flex-1 space-y-6">
            <div className="bg-white p-6 rounded-sm shadow-sm border border-stone-100">
              <h1 className="font-serif text-3xl md:text-4xl text-stone-900 mb-2">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm text-stone-500 hover:text-rose-500 cursor-pointer">{reviewCount} Ratings</span>
                <span className="text-stone-300">|</span>
                <button className="text-stone-400 hover:text-rose-500">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="border-t border-b border-stone-100 py-4 mb-6">
                <span className="block text-3xl font-bold text-rose-500 mb-1">
                  {formatPrice(product.price)}
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-stone-400 line-through">{formatPrice(product.price * 1.2)}</span>
                  <span className="bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded">-20%</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-stone-500">Color Family</span>
                  <span className="text-sm font-medium text-stone-900">Standard</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-full border border-stone-300 bg-white ring-2 ring-stone-900 ring-offset-2"></button>
                  <button className="w-8 h-8 rounded-full border border-stone-300 bg-stone-200"></button>
                  <button className="w-8 h-8 rounded-full border border-stone-300 bg-rose-100"></button>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-8">
                <span className="text-sm text-stone-500">Quantity</span>
                <div className="flex items-center border border-stone-200 rounded-sm">
                  <button 
                    onClick={handleDecrement}
                    className="p-2 hover:bg-stone-50 text-stone-500 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium text-stone-900">{quantity}</span>
                  <button 
                    onClick={handleIncrement}
                    className="p-2 hover:bg-stone-50 text-stone-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-stone-400">Only 5 items left</span>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => onBuyNow(product, quantity)}
                  className="flex-1 bg-rose-500 text-white py-3 px-6 uppercase tracking-wider text-sm font-bold hover:bg-rose-600 shadow-md hover:shadow-lg transition-all"
                >
                  Buy Now
                </button>
                <button 
                  onClick={() => onAddToCart(product, quantity)}
                  className="flex-1 bg-stone-900 text-white py-3 px-6 uppercase tracking-wider text-sm font-bold hover:bg-stone-800 shadow-md hover:shadow-lg transition-all"
                >
                  Add to Cart
                </button>
                <button 
                  onClick={() => setIsWishlist(!isWishlist)}
                  className={`p-3 border border-stone-200 rounded-sm transition-colors ${isWishlist ? 'text-rose-500 border-rose-200 bg-rose-50' : 'text-stone-400 hover:text-rose-400 hover:border-rose-300'}`}
                >
                  <Heart className={`w-5 h-5 ${isWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-sm shadow-sm border border-stone-100">
              <h3 className="font-serif text-xl text-stone-800 mb-4">Product Details</h3>
              <p className="text-stone-600 leading-relaxed mb-4">
                {product.description}
              </p>
              <ul className="list-disc list-inside text-sm text-stone-500 space-y-2">
                <li>Premium quality paper stock (300gsm)</li>
                <li>Eco-friendly printing process</li>
                <li>Includes matching envelopes</li>
                <li>Hand-inspected for perfection</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Delivery & Service */}
          <div className="lg:w-80 space-y-4">
            
            {/* Delivery Info */}
            <div className="bg-white p-4 rounded-sm shadow-sm border border-stone-100 text-sm">
              <div className="flex justify-between items-center mb-4 text-xs text-stone-400 uppercase tracking-widest">
                <span>Delivery</span>
                <Info className="w-3 h-3" />
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-stone-800">Deliver to Your Location</p>
                    <p className="text-xs text-stone-400 mt-1">Dhaka, Bangladesh</p>
                  </div>
                  <button className="ml-auto text-rose-500 text-xs font-bold uppercase">Change</button>
                </div>

                <div className="border-t border-stone-100 pt-4 flex gap-3">
                  <Truck className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium text-stone-800">Standard Delivery</p>
                      <p className="font-bold text-stone-900">{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</p>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Get it by {deliveryDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(deliveryDate.getTime() + 86400000 * 2).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-4 flex gap-3">
                  <CreditCard className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-stone-800">Cash on Delivery Available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Info */}
            <div className="bg-white p-4 rounded-sm shadow-sm border border-stone-100 text-sm">
              <div className="flex justify-between items-center mb-4 text-xs text-stone-400 uppercase tracking-widest">
                <span>Service</span>
                <Info className="w-3 h-3" />
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-stone-800">7 Days Returns</p>
                    <p className="text-xs text-stone-400 mt-1">Change of mind is not applicable</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-stone-800">Warranty not available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sold By */}
            <div className="bg-white p-4 rounded-sm shadow-sm border border-stone-100 text-sm">
               <p className="text-xs text-stone-400 uppercase tracking-widest mb-2">Sold By</p>
               <h4 className="font-serif text-lg text-stone-800">Jay's Creations</h4>
               <div className="flex gap-4 mt-2 text-xs text-stone-500">
                 <div>
                   <p className="font-bold text-stone-900">98%</p>
                   <p>Positive Seller Ratings</p>
                 </div>
                 <div>
                   <p className="font-bold text-stone-900">95%</p>
                   <p>Ship on Time</p>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

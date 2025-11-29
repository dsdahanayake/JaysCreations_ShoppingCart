import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { AIWordingWizard } from './components/AIWordingWizard';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { CustomCardDesigner } from './components/CustomCardDesigner';
import { ProductManager } from './components/ProductManager';
import { ProductDetail } from './components/ProductDetail';
import { PRODUCTS, EXCHANGE_RATES } from './constants';
import { Product, CartItem, CurrencyCode } from './types';
import { Settings } from 'lucide-react';

const App: React.FC = () => {
  // Product Inventory State (initialized with constants, but mutable)
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isProductManagerOpen, setIsProductManagerOpen] = useState(false);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  
  // View State
  const [currentView, setCurrentView] = useState<'home' | 'custom'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Tracking State
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState<string | undefined>(undefined);

  // Currency State
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  // Detect Region/Currency on Mount
  useEffect(() => {
    const userLocale = navigator.language || 'en-US';
    // Simple detection logic mapping locales to supported currencies
    if (userLocale.match(/en-GB|en-IE/)) setCurrency('GBP');
    else if (userLocale.match(/jp|ja-JP/)) setCurrency('JPY');
    else if (userLocale.match(/fr|de|it|es|nl|pt/)) setCurrency('EUR');
    else if (userLocale.match(/en-CA/)) setCurrency('CAD');
    else if (userLocale.match(/en-AU/)) setCurrency('AUD');
    else setCurrency('USD');
  }, []);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedProduct]);

  // Price Formatter Helper
  const formatPrice = useCallback((priceInUSD: number) => {
    const rate = EXCHANGE_RATES[currency] || 1;
    const convertedPrice = priceInUSD * rate;
    
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency,
    }).format(convertedPrice);
  }, [currency]);

  // -- Product Management Handlers --
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    // Also remove from cart if it exists to avoid errors
    setCart(prev => prev.filter(item => item.id !== id));
  };
  // ---------------------------------

  const handleAddToCart = (product: Product, quantity: number = 1, customMessage?: string) => {
    setCart(prev => {
      // If it's a custom product, always add as new item because text/design might differ
      if (product.id.startsWith('custom')) {
         return [...prev, { ...product, quantity, isCustom: true, customMessage }];
      }

      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    // Optional: open cart immediately? For "Buy Now" yes, for "Add to Cart" maybe just toast.
    // For this app, let's open it to confirm action.
    setIsCartOpen(true);
  };

  // Wrapper for Quick Add from Grid (default qty 1)
  const handleQuickAdd = (product: Product) => handleAddToCart(product, 1);
  
  // Wrapper for Buy Now from Detail (add and open cart)
  const handleBuyNow = (product: Product, quantity: number) => {
    handleAddToCart(product, quantity);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOpenTrackingWithId = (id: string) => {
    setTrackingOrderId(id);
    setIsCartOpen(false);
    setIsTrackingOpen(true);
  };

  const handleOpenTracking = () => {
    setTrackingOrderId(undefined);
    setIsTrackingOpen(true);
  }

  const handleNavigate = (view: 'home' | 'custom') => {
    setCurrentView(view);
    setSelectedProduct(null); // Reset detail view when navigating via navbar
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-rose-100 selection:text-rose-900">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAI={() => setIsAIModalOpen(true)}
        onOpenTracking={handleOpenTracking}
        onNavigate={handleNavigate}
        currentView={selectedProduct ? 'home' : currentView} // Highlight home when in detail view
        currency={currency}
        onCurrencyChange={setCurrency}
      />
      
      <main>
        {selectedProduct ? (
          <ProductDetail 
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
            onAddToCart={(p, q) => handleAddToCart(p, q)}
            onBuyNow={handleBuyNow}
            formatPrice={formatPrice}
          />
        ) : currentView === 'home' ? (
          <>
            <Hero />
            <ProductGrid 
              products={products} 
              onAddToCart={handleQuickAdd} 
              onProductClick={handleProductClick}
              formatPrice={formatPrice}
            />
            
            {/* Banner for Custom Design (Navigational) */}
             <div className="bg-stone-900 py-16 px-6 text-center">
              <div className="max-w-3xl mx-auto">
                <h3 className="font-serif text-3xl text-white mb-4">Have a unique vision?</h3>
                <p className="text-stone-400 mb-8">
                  Create a completely bespoke card using our AI design studio. 
                  Choose your style, describe your dream design, and add your message.
                </p>
                <button 
                  onClick={() => setCurrentView('custom')}
                  className="bg-rose-400 text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-rose-500 transition-colors"
                >
                  Start Designing
                </button>
              </div>
            </div>

            {/* Banner for AI Feature */}
            <div className="bg-rose-50 py-12 px-6 text-center my-12">
              <div className="max-w-3xl mx-auto">
                <h3 className="font-serif text-3xl text-rose-950 mb-4">Words don't come easy?</h3>
                <p className="text-stone-600 mb-6">
                  Let our AI Muse help you craft the perfect vows, thank you notes, or invitation wording.
                  Tailored to your tone, free of charge.
                </p>
                <button 
                  onClick={() => setIsAIModalOpen(true)}
                  className="border-b-2 border-rose-400 text-rose-900 pb-1 hover:text-rose-600 hover:border-rose-600 transition-colors uppercase tracking-widest text-xs font-bold"
                >
                  Try the Wording Wizard
                </button>
              </div>
            </div>
          </>
        ) : (
          <CustomCardDesigner 
            onAddToCart={(p, msg) => handleAddToCart(p, 1, msg)} 
            formatPrice={formatPrice}
          />
        )}

        <footer className="bg-stone-900 text-stone-400 py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                <div>
                    <h4 className="text-white font-serif text-xl mb-4">Jay's Creations</h4>
                    <p className="text-sm font-light">Celebrating love through the art of paper.</p>
                </div>
                <div>
                    <h5 className="text-white uppercase tracking-widest text-xs font-bold mb-4">Help</h5>
                    <ul className="space-y-2 text-sm font-light">
                        <li>Shipping & Returns</li>
                        <li>Size Guide</li>
                        <li>FAQ</li>
                        <li><button onClick={handleOpenTracking} className="hover:text-white">Track Order</button></li>
                    </ul>
                </div>
                <div>
                    <h5 className="text-white uppercase tracking-widest text-xs font-bold mb-4">Contact</h5>
                    <p className="text-sm font-light">hello@jayscreations.com</p>
                    <div className="mt-6 pt-6 border-t border-stone-800">
                        <button 
                            onClick={() => setIsProductManagerOpen(true)}
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-600 hover:text-rose-400 transition-colors"
                        >
                            <Settings className="w-4 h-4" />
                            <span>Manage Store</span>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onTrackOrder={handleOpenTrackingWithId}
        formatPrice={formatPrice}
      />

      <AIWordingWizard 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
      />

      <OrderTrackingModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
        initialOrderId={trackingOrderId}
        formatPrice={formatPrice}
      />

      <ProductManager
        isOpen={isProductManagerOpen}
        onClose={() => setIsProductManagerOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    </div>
  );
};

export default App;

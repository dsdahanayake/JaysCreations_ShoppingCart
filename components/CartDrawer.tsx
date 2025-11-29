import React, { useState } from 'react';
import { X, Trash2, ArrowRight, Loader2, CheckCircle2, Wand2 } from 'lucide-react';
import { CartItem } from '../types';
import { createOrder } from '../services/orderService';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  onClearCart: () => void;
  onTrackOrder: (orderId: string) => void;
  formatPrice: (price: number) => string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onRemove, 
  onClearCart,
  onTrackOrder,
  formatPrice
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderCompleteId, setOrderCompleteId] = useState<string | null>(null);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const order = await createOrder(cart, total);
      setOrderCompleteId(order.id);
      onClearCart();
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleClose = () => {
    // Reset state when closing after a successful order
    if (orderCompleteId) {
      setTimeout(() => {
        setOrderCompleteId(null);
      }, 300);
    }
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleClose}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Success View */}
        {orderCompleteId ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in-up">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="font-serif text-3xl text-stone-800 mb-2">Order Confirmed!</h2>
            <p className="text-stone-500 mb-8">Thank you for choosing Jay's Creations.</p>
            
            <div className="bg-stone-50 p-6 w-full rounded-lg border border-stone-100 mb-8">
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">Order Number</p>
              <p className="font-serif text-2xl text-stone-900 select-all">{orderCompleteId}</p>
            </div>

            <button 
              onClick={() => {
                onTrackOrder(orderCompleteId);
                handleClose();
              }}
              className="w-full bg-stone-800 text-white py-4 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors mb-3"
            >
              Track Order
            </button>
            <button 
              onClick={handleClose}
              className="text-stone-400 hover:text-stone-600 text-sm underline underline-offset-4"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Standard Cart View */
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center">
              <h2 className="font-serif text-2xl text-stone-800">Your Basket</h2>
              <button onClick={handleClose} className="p-2 hover:bg-stone-50 rounded-full transition-colors">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-400">
                  <p className="font-serif text-xl mb-2">It's quiet in here.</p>
                  <p className="text-sm">Start adding items to your collection.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-20 h-24 bg-stone-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        {item.isCustom && (
                            <div className="absolute top-0 right-0 bg-rose-400 text-white p-1">
                                <Wand2 className="w-3 h-3" />
                            </div>
                        )}
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
                      <div>
                        <h4 className="font-serif text-stone-800 truncate">{item.name}</h4>
                        <p className="text-xs text-stone-500 uppercase">{item.category}</p>
                        {item.isCustom && item.customMessage && (
                            <p className="text-[10px] text-stone-400 italic mt-1 truncate">"{item.customMessage}"</p>
                        )}
                      </div>
                      <div className="flex justify-between items-end">
                        <p className="text-sm font-semibold text-stone-900">{formatPrice(item.price)}</p>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-stone-400 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-stone-50 border-t border-stone-100">
              <div className="flex justify-between items-center mb-4 text-stone-800">
                <span className="font-sans text-sm uppercase tracking-wide">Subtotal</span>
                <span className="font-serif text-xl">{formatPrice(total)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0 || isCheckingOut}
                className="w-full bg-stone-800 text-white py-4 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
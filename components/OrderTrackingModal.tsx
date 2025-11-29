import React, { useState, useEffect } from 'react';
import { X, Search, Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import { getOrder } from '../services/orderService';
import { Order } from '../types';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderId?: string;
  formatPrice: (price: number) => string;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ isOpen, onClose, initialOrderId, formatPrice }) => {
  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen && initialOrderId) {
      setSearchId(initialOrderId);
      handleTrack(initialOrderId);
    } else if (!isOpen) {
      // Reset when closed
      setOrder(null);
      setSearchId('');
      setError('');
    }
  }, [isOpen, initialOrderId]);

  const handleTrack = async (id: string) => {
    if (!id.trim()) return;
    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const result = await getOrder(id);
      if (result) {
        setOrder(result);
      } else {
        setError('Order not found. Please check the ID and try again.');
      }
    } catch (e) {
      setError('System error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { key: 'placed', label: 'Order Placed', icon: Package, date: order?.date },
    { key: 'processing', label: 'Processing', icon: Clock, date: null },
    { key: 'shipped', label: 'Shipped', icon: Truck, date: null },
    { key: 'delivered', label: 'Delivered', icon: CheckCircle, date: order?.estimatedDelivery }
  ];

  const getCurrentStepIndex = (status: string) => {
    const statusMap = { 'placed': 0, 'processing': 1, 'shipped': 2, 'delivered': 3 };
    return statusMap[status as keyof typeof statusMap] || 0;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white shadow-2xl overflow-hidden rounded-sm animate-fade-in-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-stone-50 p-6 border-b border-stone-100 flex justify-between items-center">
          <h3 className="font-serif text-2xl text-stone-800">Track Your Order</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="flex gap-2 mb-8">
            <input 
              type="text" 
              placeholder="Enter Order ID (e.g., ORD-DEMO-01)" 
              className="flex-1 p-3 border border-stone-200 outline-none text-sm placeholder:text-stone-300 focus:border-rose-300 transition-colors uppercase"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack(searchId)}
            />
            <button 
              onClick={() => handleTrack(searchId)}
              disabled={loading}
              className="bg-stone-800 text-white px-6 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors disabled:opacity-50"
            >
              {loading ? '...' : <Search className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-900 p-4 rounded text-sm text-center mb-4">
              {error}
            </div>
          )}

          {order && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex justify-between items-start border-b border-stone-100 pb-4">
                <div>
                  <h4 className="font-serif text-xl text-stone-800">{order.items.length > 0 ? `${order.items.length} Items` : 'Order Details'}</h4>
                  <p className="text-stone-500 text-sm">Total: {formatPrice(order.total)}</p>
                </div>
                {order.trackingNumber && (
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-stone-400">Tracking Number</p>
                    <p className="font-mono text-stone-700">{order.trackingNumber}</p>
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="relative pl-4 space-y-8 before:absolute before:left-[27px] before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-100">
                {steps.map((step, index) => {
                  const currentStep = getCurrentStepIndex(order.status);
                  const isActive = index <= currentStep;
                  const isCurrent = index === currentStep;
                  const Icon = step.icon;

                  return (
                    <div key={step.key} className={`relative flex items-center gap-4 ${isActive ? 'text-stone-800' : 'text-stone-300'}`}>
                      <div className={`
                        relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-500
                        ${isActive ? 'bg-white border-rose-400 text-rose-500' : 'bg-stone-50 border-stone-200 text-stone-300'}
                        ${isCurrent ? 'ring-4 ring-rose-50' : ''}
                      `}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className={`text-sm font-bold uppercase tracking-wider ${isActive ? 'text-stone-800' : 'text-stone-300'}`}>
                          {step.label}
                        </p>
                        {isActive && step.date && (
                          <p className="text-xs text-stone-500 mt-0.5">{step.date}</p>
                        )}
                        {step.key === 'shipped' && order.status === 'shipped' && (
                           <p className="text-xs text-rose-400 mt-0.5 animate-pulse">In Transit</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Fake Map Preview if shipped */}
              {(order.status === 'shipped' || order.status === 'delivered') && (
                <div className="bg-stone-100 rounded-lg p-4 flex items-center gap-3 text-stone-500">
                    <MapPin className="w-5 h-5" />
                    <span className="text-sm">Package is on its way to your destination.</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
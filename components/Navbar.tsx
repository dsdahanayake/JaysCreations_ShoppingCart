import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Menu, Sparkles, PackageSearch, PenTool, Globe, Search, ChevronDown } from 'lucide-react';
import { CurrencyCode } from '../types';
import { CURRENCY_LIST } from '../constants';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAI: () => void;
  onOpenTracking: () => void;
  onNavigate: (view: 'home' | 'custom') => void;
  currentView: 'home' | 'custom';
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  onOpenCart, 
  onOpenAI, 
  onOpenTracking, 
  onNavigate,
  currentView,
  currency,
  onCurrencyChange
}) => {
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const currencyRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredCurrencies = CURRENCY_LIST.filter(c => 
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-100 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu (Placeholder) */}
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-stone-600" />
        </div>

        {/* Logo */}
        <div className="flex-1 text-center md:text-left cursor-pointer" onClick={() => onNavigate('home')}>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-stone-800 tracking-wide">
            Jay's Creations
          </h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-stone-600 font-sans text-sm tracking-widest uppercase items-center">
          <button 
            onClick={() => onNavigate('home')} 
            className={`hover:text-rose-400 transition-colors ${currentView === 'home' ? 'text-stone-900 font-bold' : ''}`}
          >
            Shop
          </button>
          <button 
            onClick={() => onNavigate('custom')} 
            className={`hover:text-rose-400 transition-colors flex items-center gap-1 ${currentView === 'custom' ? 'text-rose-500 font-bold' : ''}`}
          >
            <PenTool className="w-3 h-3" />
            Custom Design
          </button>
          <button onClick={onOpenTracking} className="hover:text-rose-400 transition-colors">Track Order</button>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 md:ml-8">
          
          {/* Currency Selector */}
          <div className="hidden md:block relative" ref={currencyRef}>
            <button 
              onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              className="flex items-center space-x-1 text-stone-500 hover:text-stone-800 text-xs font-bold uppercase tracking-widest px-2 py-1 rounded hover:bg-stone-50 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{currency}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            
            {isCurrencyOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-stone-100 shadow-xl rounded-sm p-2 animate-fade-in z-50">
                {/* Search Bar */}
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Search currency..."
                    className="w-full pl-8 pr-3 py-2 text-xs border border-stone-200 rounded-sm focus:border-rose-300 outline-none bg-stone-50"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoFocus
                  />
                </div>
                
                {/* Scrollable List */}
                <div className="max-h-64 overflow-y-auto hide-scrollbar space-y-1">
                  {filteredCurrencies.length > 0 ? (
                    filteredCurrencies.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          onCurrencyChange(c.code);
                          setIsCurrencyOpen(false);
                          setSearchTerm('');
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs hover:bg-stone-50 rounded-sm transition-colors ${currency === c.code ? 'bg-rose-50 text-rose-900 font-bold' : 'text-stone-600'}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-bold w-8">{c.code}</span>
                          <span className="truncate max-w-[140px] text-stone-500">{c.name}</span>
                        </span>
                        <span className="text-stone-400">{c.symbol}</span>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-stone-400">
                      No currency found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={onOpenTracking}
            className="md:hidden text-stone-600"
          >
             <PackageSearch className="w-5 h-5" />
          </button>

            <button 
            onClick={onOpenAI}
            className="flex items-center space-x-1 bg-rose-50 hover:bg-rose-100 text-rose-900 px-3 py-1.5 rounded-full transition-colors text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3 h-3" />
            <span className="hidden sm:inline">AI Writer</span>
          </button>

          <button onClick={onOpenCart} className="relative p-2 hover:bg-stone-100 rounded-full transition-colors">
            <ShoppingBag className="w-5 h-5 text-stone-800" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-rose-400 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
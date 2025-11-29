import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { X, Plus, Save, Trash2, Image as ImageIcon, AlertCircle, Check } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface ProductManagerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const EMPTY_PRODUCT: Product = {
  id: '',
  name: '',
  price: 0,
  category: 'invitation',
  image: '',
  description: '',
  isNew: false,
};

export const ProductManager: React.FC<ProductManagerProps> = ({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}) => {
  const [selectedId, setSelectedId] = useState<string | 'new'>('new');
  const [formData, setFormData] = useState<Product>(EMPTY_PRODUCT);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');

  // Sync form when selection changes
  useEffect(() => {
    if (selectedId === 'new') {
      setFormData({ ...EMPTY_PRODUCT, id: `prod-${Date.now()}` });
    } else {
      const product = products.find(p => p.id === selectedId);
      if (product) setFormData(product);
    }
    setSaveStatus('idle');
  }, [selectedId, products]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedId === 'new') {
      onAddProduct(formData);
      // Reset for next new entry, but keep id unique
      setFormData({ ...EMPTY_PRODUCT, id: `prod-${Date.now() + 1}` });
      setSelectedId('new');
    } else {
      onUpdateProduct(formData);
    }
    
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleDelete = () => {
    if (selectedId !== 'new' && confirm('Are you sure you want to delete this product?')) {
      onDeleteProduct(selectedId);
      setSelectedId('new');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-5xl h-[80vh] bg-white shadow-2xl overflow-hidden rounded-sm animate-fade-in-up flex flex-col md:flex-row">
        
        {/* Sidebar: Product List */}
        <div className="w-full md:w-1/3 border-r border-stone-100 bg-stone-50 flex flex-col h-full">
          <div className="p-4 border-b border-stone-100 bg-white">
            <h3 className="font-serif text-xl text-stone-800 mb-4">Inventory</h3>
            <button 
              onClick={() => setSelectedId('new')}
              className={`w-full py-3 flex items-center justify-center gap-2 uppercase tracking-widest text-xs font-bold transition-colors ${
                selectedId === 'new' 
                  ? 'bg-rose-400 text-white' 
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-rose-300'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {products.map(product => (
              <div 
                key={product.id}
                onClick={() => setSelectedId(product.id)}
                className={`p-3 rounded-lg flex items-center gap-3 cursor-pointer transition-colors border ${
                  selectedId === product.id 
                    ? 'bg-white border-rose-400 shadow-sm' 
                    : 'bg-transparent border-transparent hover:bg-stone-100'
                }`}
              >
                <div className="w-12 h-12 bg-stone-200 rounded overflow-hidden flex-shrink-0">
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-stone-800 truncate">{product.name}</p>
                  <p className="text-xs text-stone-500">${product.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main: Edit Form */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-white relative">
            <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 hover:bg-stone-100 rounded-full text-stone-400 hover:text-stone-600">
                <X className="w-5 h-5" />
            </button>

            <div className="p-8 h-full overflow-y-auto">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="font-serif text-3xl text-stone-800">
                                {selectedId === 'new' ? 'New Product' : 'Edit Product'}
                            </h2>
                            <p className="text-stone-500 text-sm mt-1">
                                {selectedId === 'new' ? 'Add a new item to your store.' : `Editing ID: ${formData.id}`}
                            </p>
                        </div>
                        {selectedId !== 'new' && (
                            <button 
                                onClick={handleDelete}
                                className="text-stone-400 hover:text-red-500 p-2 transition-colors"
                                title="Delete Product"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Product Name</label>
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full p-3 border border-stone-200 outline-none text-sm focus:border-rose-400 transition-colors bg-stone-50 focus:bg-white"
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Price ($)</label>
                                        <input 
                                            type="number" 
                                            required
                                            min="0"
                                            step="0.01"
                                            className="w-full p-3 border border-stone-200 outline-none text-sm focus:border-rose-400 transition-colors bg-stone-50 focus:bg-white"
                                            value={formData.price}
                                            onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Category</label>
                                        <select 
                                            className="w-full p-3 border border-stone-200 outline-none text-sm focus:border-rose-400 transition-colors bg-stone-50 focus:bg-white"
                                            value={formData.category}
                                            onChange={e => setFormData({...formData, category: e.target.value as any})}
                                        >
                                            {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                                                <option key={c.id} value={c.id}>{c.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Description</label>
                                    <textarea 
                                        required
                                        className="w-full p-3 border border-stone-200 outline-none text-sm focus:border-rose-400 transition-colors bg-stone-50 focus:bg-white h-32 resize-none"
                                        value={formData.description}
                                        onChange={e => setFormData({...formData, description: e.target.value})}
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input 
                                        type="checkbox" 
                                        id="isNew"
                                        checked={formData.isNew}
                                        onChange={e => setFormData({...formData, isNew: e.target.checked})}
                                        className="w-4 h-4 text-rose-500 focus:ring-rose-400 border-stone-300 rounded"
                                    />
                                    <label htmlFor="isNew" className="text-sm text-stone-700">Mark as New Arrival</label>
                                </div>
                            </div>

                            {/* Image Section */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Image URL</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" 
                                            required
                                            placeholder="https://..."
                                            className="w-full p-3 border border-stone-200 outline-none text-sm focus:border-rose-400 transition-colors bg-stone-50 focus:bg-white"
                                            value={formData.image}
                                            onChange={e => setFormData({...formData, image: e.target.value})}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setFormData({...formData, image: `https://picsum.photos/seed/${Date.now()}/600/800`})}
                                            className="p-3 bg-stone-200 hover:bg-stone-300 text-stone-600 rounded"
                                            title="Generate Random Image"
                                        >
                                            <ImageIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="relative aspect-[3/4] w-full bg-stone-100 rounded border border-stone-200 overflow-hidden flex items-center justify-center">
                                    {formData.image ? (
                                        <img 
                                            src={formData.image} 
                                            alt="Preview" 
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x800?text=Invalid+Image+URL';
                                            }}
                                        />
                                    ) : (
                                        <div className="text-stone-400 flex flex-col items-center">
                                            <ImageIcon className="w-8 h-8 mb-2" />
                                            <span className="text-xs">Image Preview</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-stone-100 flex items-center justify-end gap-4">
                            {saveStatus === 'saved' && (
                                <span className="text-green-600 text-sm flex items-center gap-1 animate-fade-in">
                                    <Check className="w-4 h-4" /> Saved Successfully
                                </span>
                            )}
                            <button 
                                type="submit"
                                className="bg-stone-800 text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" />
                                <span>{selectedId === 'new' ? 'Add Product' : 'Save Changes'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Sparkles, Wand2, Type, Layout, ShoppingBag, Loader2, RefreshCw } from 'lucide-react';
import { generateCardDesign } from '../services/geminiService';
import { Product } from '../types';

interface CustomCardDesignerProps {
  onAddToCart: (product: Product, customMessage: string) => void;
  formatPrice: (price: number) => string;
}

export const CustomCardDesigner: React.FC<CustomCardDesignerProps> = ({ onAddToCart, formatPrice }) => {
  const [designPrompt, setDesignPrompt] = useState('');
  const [cardText, setCardText] = useState('Together with their families\n[Name] & [Name]\ninvite you to celebrate...');
  const [style, setStyle] = useState('watercolor');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [textColor, setTextColor] = useState('#1c1917'); // stone-900

  const handleGenerate = async () => {
    if (!designPrompt.trim()) return;
    setLoading(true);
    try {
      const image = await generateCardDesign(designPrompt, style);
      setGeneratedImage(image);
    } catch (error) {
      console.error(error);
      alert('Could not generate image. Please check API key configuration.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!generatedImage) return;
    
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: 'Custom Bespoke Design',
      price: 8.50,
      category: 'invitation',
      image: generatedImage,
      description: `Custom design: ${style} - ${designPrompt.substring(0, 30)}...`,
    };
    
    onAddToCart(customProduct, cardText);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 animate-fade-in-up">
      <div className="text-center mb-12">
        <h2 className="font-serif text-4xl text-stone-800 mb-4">Design Your Dream Card</h2>
        <p className="text-stone-500 max-w-2xl mx-auto">
          Describe your vision, and our AI Artisan will paint the background. Then, add your personal message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <div className="space-y-8">
          
          {/* Step 1: Design */}
          <div className="bg-white p-6 shadow-sm border border-stone-100 rounded-sm">
            <div className="flex items-center gap-2 mb-4 text-rose-400">
              <Wand2 className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-xs">1. Create Background</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Art Style</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Watercolor', 'Minimalist Line Art', 'Vintage Floral', 'Abstract Gold', 'Oil Painting', 'Dark Moody'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStyle(s)}
                      className={`py-2 px-1 text-xs border transition-colors ${
                        style === s 
                          ? 'bg-stone-800 text-white border-stone-800' 
                          : 'border-stone-200 text-stone-600 hover:border-stone-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Visual Description</label>
                <textarea 
                  className="w-full p-3 border border-stone-200 rounded-sm h-24 resize-none focus:border-rose-300 focus:ring-1 focus:ring-rose-300 outline-none text-sm placeholder:text-stone-300"
                  placeholder="E.g., A wreath of eucalyptus leaves with soft pink peonies in the corners..."
                  value={designPrompt}
                  onChange={(e) => setDesignPrompt(e.target.value)}
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading || !designPrompt}
                className="w-full bg-stone-800 text-white py-3 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{loading ? 'Painting...' : 'Generate Design'}</span>
              </button>
            </div>
          </div>

          {/* Step 2: Text */}
          <div className="bg-white p-6 shadow-sm border border-stone-100 rounded-sm">
            <div className="flex items-center gap-2 mb-4 text-stone-400">
              <Type className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-xs">2. Customize Text</h3>
            </div>
            
            <div className="space-y-4">
              <textarea 
                className="w-full p-3 border border-stone-200 rounded-sm h-32 resize-none focus:border-stone-400 outline-none text-sm font-serif"
                value={cardText}
                onChange={(e) => setCardText(e.target.value)}
              />
              
              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Text Color</label>
                <div className="flex gap-2">
                  {['#1c1917', '#881337', '#1e3a8a', '#14532d', '#78350f', '#701a75'].map(c => (
                    <button
                      key={c}
                      onClick={() => setTextColor(c)}
                      className={`w-8 h-8 rounded-full border-2 ${textColor === c ? 'border-stone-400' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Preview */}
        <div className="sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-stone-400">
              <Layout className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-xs">Preview</h3>
            </div>
            {generatedImage && (
              <button 
                onClick={() => setGeneratedImage(null)}
                className="text-xs text-rose-400 hover:text-rose-600 flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Start Over
              </button>
            )}
          </div>

          <div className="relative aspect-[3/4] w-full bg-stone-100 shadow-xl overflow-hidden group">
            {generatedImage ? (
              <>
                <img 
                  src={generatedImage} 
                  alt="Custom Design" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center pointer-events-none">
                  <p 
                    className="font-serif text-xl sm:text-2xl md:text-3xl whitespace-pre-wrap leading-relaxed"
                    style={{ color: textColor }}
                  >
                    {cardText}
                  </p>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-300 p-8 text-center border-2 border-dashed border-stone-200 m-4">
                <Sparkles className="w-12 h-12 mb-4 opacity-50" />
                <p className="font-serif text-xl mb-2">Your canvas is empty</p>
                <p className="text-sm">Use the tools on the left to create your bespoke design.</p>
              </div>
            )}
          </div>

          <div className="mt-8">
            <button 
              onClick={handleAddToCart}
              disabled={!generatedImage}
              className="w-full bg-rose-400 text-white py-4 uppercase tracking-widest text-sm font-bold hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add Custom Card to Basket - {formatPrice(8.50)}</span>
            </button>
            <p className="text-center text-xs text-stone-400 mt-3">
              *Custom designs are reviewed by our artists before printing to ensure highest quality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
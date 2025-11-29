import React, { useState } from 'react';
import { Sparkles, X, Copy, Check, Loader2, Bot } from 'lucide-react';
import { generateWeddingWording } from '../services/geminiService';
import { Tone, AIWordingRequest } from '../types';

interface AIWordingWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIWordingWizard: React.FC<AIWordingWizardProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [formData, setFormData] = useState<AIWordingRequest>({
    type: 'invitation',
    tone: 'romantic',
    keyDetails: '',
    senderName: '',
    recipientName: ''
  });

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    setResult(null);
    try {
      const text = await generateWeddingWording(formData);
      setResult(text);
      setStep(2);
    } catch (e) {
      console.error(e);
      setResult("Oops! The muse is sleeping. Please check your connection or API key.");
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setStep(1);
    setResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white shadow-2xl overflow-hidden rounded-sm animate-fade-in-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-50 to-stone-50 p-6 border-b border-stone-100 flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-2 text-rose-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">AI Muse</span>
            </div>
            <h3 className="font-serif text-2xl text-stone-800">Wedding Wording Wizard</h3>
            <p className="text-stone-500 text-sm mt-1">Struggling with vows or invites? Let Gemini assist.</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Type</label>
                  <select 
                    className="w-full p-2 border border-stone-200 focus:border-rose-300 focus:ring-1 focus:ring-rose-300 outline-none bg-stone-50 text-stone-700 text-sm"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                  >
                    <option value="invitation">Invitation</option>
                    <option value="vows">Wedding Vows</option>
                    <option value="thank-you">Thank You Note</option>
                    <option value="toast">Wedding Toast</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Tone</label>
                  <select 
                    className="w-full p-2 border border-stone-200 focus:border-rose-300 focus:ring-1 focus:ring-rose-300 outline-none bg-stone-50 text-stone-700 text-sm"
                    value={formData.tone}
                    onChange={(e) => setFormData({...formData, tone: e.target.value as Tone})}
                  >
                    <option value="romantic">Romantic</option>
                    <option value="formal">Formal</option>
                    <option value="witty">Witty & Fun</option>
                    <option value="minimalist">Minimalist</option>
                    <option value="poetic">Poetic</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Names (Optional)</label>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Sender/Couple"
                    className="w-full p-2 border border-stone-200 outline-none text-sm placeholder:text-stone-300"
                    value={formData.senderName}
                    onChange={(e) => setFormData({...formData, senderName: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Recipient"
                    className="w-full p-2 border border-stone-200 outline-none text-sm placeholder:text-stone-300"
                    value={formData.recipientName}
                    onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-2">Key Details</label>
                <textarea 
                  className="w-full p-3 border border-stone-200 h-24 resize-none outline-none text-sm placeholder:text-stone-300"
                  placeholder="E.g., Outdoor garden ceremony at sunset, intimate gathering, mentioning our dog..."
                  value={formData.keyDetails}
                  onChange={(e) => setFormData({...formData, keyDetails: e.target.value})}
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-stone-800 text-white py-3 uppercase tracking-widest text-xs font-bold hover:bg-stone-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2 mt-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{loading ? 'Consulting the Muse...' : 'Generate Magic'}</span>
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-stone-50 p-6 rounded-lg mb-6 relative group">
                <Bot className="w-6 h-6 text-rose-300 absolute -top-3 -left-3 bg-white p-1 rounded-full shadow-sm" />
                <p className="font-serif text-lg text-stone-700 italic leading-relaxed whitespace-pre-wrap">
                  {result}
                </p>
              </div>
              
              <div className="flex space-x-3">
                <button 
                  onClick={handleReset}
                  className="flex-1 py-3 border border-stone-200 text-stone-600 uppercase tracking-widest text-xs font-bold hover:bg-stone-50"
                >
                  Try Again
                </button>
                <button 
                  onClick={handleCopy}
                  className="flex-1 py-3 bg-rose-400 text-white uppercase tracking-widest text-xs font-bold hover:bg-rose-500 flex items-center justify-center space-x-2"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

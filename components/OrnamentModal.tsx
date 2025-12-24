import React, { useState } from 'react';
import { OrnamentIcons } from './Icons';

interface OrnamentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (type: number, message: string) => Promise<void>;
}

export const OrnamentModal = ({ isOpen, onClose, onSubmit }: OrnamentModalProps) => {
  const [selectedType, setSelectedType] = useState(0);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      await onSubmit(selectedType + 1, message.trim());
      setMessage('');
      setSelectedType(0);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-sm shadow-2xl border border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4 text-center">Leave a Message</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Ornament Selection */}
          <div className="space-y-2">
            <label className="text-sm text-slate-400 block">Choose Ornament</label>
            <div className="grid grid-cols-6 gap-2">
              {OrnamentIcons.map((Icon, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedType(index)}
                  className={`p-1 rounded-lg transition-all ${
                    selectedType === index 
                      ? 'bg-slate-700 ring-2 ring-emerald-500 scale-110' 
                      : 'hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="w-full h-full" />
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <label className="text-sm text-slate-400 block">
              Message ({message.length}/60)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={60}
              placeholder="Merry Christmas! 🎄"
              className="w-full h-24 px-3 py-2 rounded-lg bg-slate-900 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="flex-1 px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-colors disabled:opacity-50"
            >
              {loading ? 'Hanging...' : 'Hang It!'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

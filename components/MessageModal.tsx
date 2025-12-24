import React from 'react';
import { OrnamentIcons } from './Icons';

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    ornament_type: number;
    message: string;
    created_at: string;
  } | null;
}

export const MessageModal = ({ isOpen, onClose, data }: MessageModalProps) => {
  if (!isOpen || !data) return null;

  const Icon = OrnamentIcons[data.ornament_type - 1] || OrnamentIcons[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-slate-800 rounded-xl p-8 w-full max-w-xs shadow-2xl border border-slate-700 text-center relative transform transition-all scale-100" onClick={e => e.stopPropagation()}>
        <div className="w-16 h-16 mx-auto mb-4 animate-bounce">
          <Icon />
        </div>
        
        <p className="text-xl text-white font-medium leading-relaxed mb-6 font-handwriting break-words">
          "{data.message}"
        </p>

        <div className="text-xs text-slate-500 mb-6">
          {new Date(data.created_at).toLocaleDateString()}
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};

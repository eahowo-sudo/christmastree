'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { TreeIcon, OrnamentIcons } from '@/components/Icons';
import { OrnamentModal } from '@/components/OrnamentModal';
import { MessageModal } from '@/components/MessageModal';

// Predefined positions for 20 ornaments (top%, left%)
// Adjusted to fit within the tree triangle
const POSITIONS = [
  { top: '25%', left: '50%' },
  { top: '35%', left: '42%' }, { top: '35%', left: '58%' },
  { top: '45%', left: '35%' }, { top: '45%', left: '50%' }, { top: '45%', left: '65%' },
  { top: '55%', left: '30%' }, { top: '55%', left: '45%' }, { top: '55%', left: '60%' }, { top: '55%', left: '75%' },
  { top: '65%', left: '25%' }, { top: '65%', left: '40%' }, { top: '65%', left: '55%' }, { top: '65%', left: '70%' }, { top: '65%', left: '80%' },
  { top: '75%', left: '20%' }, { top: '75%', left: '35%' }, { top: '75%', left: '50%' }, { top: '75%', left: '65%' }, { top: '75%', left: '80%' },
];

interface Ornament {
  id: string;
  ornament_type: number;
  message: string;
  created_at: string;
}

export default function TreeCanvas({ treeId, treeName }: { treeId: string; treeName: string }) {
  const [ornaments, setOrnaments] = useState<Ornament[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedOrnament, setSelectedOrnament] = useState<Ornament | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrnaments = async () => {
    const { data } = await supabase
      .from('ornaments')
      .select('*')
      .eq('tree_id', treeId)
      .order('created_at', { ascending: true });
    
    if (data) setOrnaments(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrnaments();
    
    // Realtime subscription
    const channel = supabase
      .channel('ornaments')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ornaments', filter: `tree_id=eq.${treeId}` }, 
        (payload) => {
          setOrnaments((prev) => [...prev, payload.new as Ornament]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [treeId]);

  const handleAddOrnament = async (type: number, message: string) => {
    const { error } = await supabase.from('ornaments').insert([{
      tree_id: treeId,
      ornament_type: type,
      message
    }]);

    if (error) {
      console.error(error);
      alert('Failed to add message');
    }
  };

  const isFull = ornaments.length >= 20;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard! 📋');
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto relative pb-20">
      <h1 className="text-2xl font-bold text-white mb-6 drop-shadow-md px-4 text-center">
        {treeName}'s Tree 🎄
      </h1>

      {/* Tree Container */}
      <div className="relative w-full aspect-[2/3] max-w-[350px]">
        <TreeIcon className="w-full h-full drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]" />
        
        {/* Ornaments */}
        {ornaments.map((ornament, index) => {
          if (index >= POSITIONS.length) return null; // Safety check
          const Icon = OrnamentIcons[(ornament.ornament_type - 1) % OrnamentIcons.length];
          const pos = POSITIONS[index];
          
          return (
            <button
              key={ornament.id}
              onClick={() => setSelectedOrnament(ornament)}
              className="absolute w-10 h-10 -ml-5 -mt-5 transition-transform hover:scale-125 animate-in zoom-in duration-300 cursor-pointer z-10 hover:z-20"
              style={{ top: pos.top, left: pos.left }}
            >
              <Icon className="w-full h-full drop-shadow-md filter brightness-110" />
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4 px-4 z-40">
        <button
          onClick={handleShare}
          className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all active:scale-95"
        >
          Share Link 🔗
        </button>
        <button
          onClick={() => setIsAddModalOpen(true)}
          disabled={isFull}
          className={`font-bold py-3 px-8 rounded-full shadow-lg transition-all active:scale-95 flex items-center gap-2 ${
            isFull 
              ? 'bg-slate-600 text-slate-400 cursor-not-allowed' 
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]'
          }`}
        >
          {isFull ? 'Tree Full 🎄' : 'Add Message 🎁'}
        </button>
      </div>

      <OrnamentModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddOrnament}
      />

      <MessageModal
        isOpen={!!selectedOrnament}
        onClose={() => setSelectedOrnament(null)}
        data={selectedOrnament}
      />
    </div>
  );
}

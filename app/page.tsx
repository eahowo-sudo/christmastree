'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { TreeIcon } from '@/components/Icons';

export default function Home() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreateTree = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('trees')
        .insert([{ name: name.trim() }])
        .select()
        .single();

      if (error) throw error;
      if (data) {
        router.push(`/t/${data.id}`);
      }
    } catch (error) {
      console.error('Error creating tree:', error);
      alert('Failed to create tree. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <div className="mb-8 animate-pulse">
        <TreeIcon className="w-32 h-32 mx-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
      </div>
      
      <h1 className="text-3xl font-bold mb-2 text-white drop-shadow-md">
        Christmas Tree
      </h1>
      <p className="text-slate-300 mb-8 text-sm">
        Create your own tree and collect messages 🎄
      </p>

      <form onSubmit={handleCreateTree} className="w-full max-w-xs space-y-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-center"
          maxLength={20}
          required
        />
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(16,185,129,0.4)]"
        >
          {loading ? 'Creating...' : 'Make My Tree'}
        </button>
      </form>
    </main>
  );
}

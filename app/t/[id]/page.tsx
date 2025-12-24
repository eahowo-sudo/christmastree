import { supabase } from '@/lib/supabase';
import TreeCanvas from '@/components/TreeCanvas';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const revalidate = 0; // Disable static caching for tree data

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TreePage({ params }: PageProps) {
  const { id } = await params;

  const { data: tree } = await supabase
    .from('trees')
    .select('name')
    .eq('id', id)
    .single();

  if (!tree) {
    return notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-900 overflow-hidden">
      {/* Back to Home */}
      <Link 
        href="/" 
        className="absolute top-4 left-4 text-slate-400 hover:text-white text-sm z-50 flex items-center gap-1"
      >
        ← Make New Tree
      </Link>

      <div className="w-full flex-1 flex items-center justify-center pt-12">
        <TreeCanvas treeId={id} treeName={tree.name} />
      </div>
    </main>
  );
}

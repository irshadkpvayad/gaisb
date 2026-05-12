'use client';

import Link from 'next/link';

export function RightSidebar() {
  return (
    <aside className="w-full lg:w-72 lg:border-l border-gray-100 p-8 flex flex-col gap-10 shrink-0 hidden lg:flex sticky top-[72px] h-[calc(100vh-72px)] overflow-y-auto">
      <div>
        <h3 className="text-xs font-black uppercase tracking-widest text-black mb-6">Trending on Lexis</h3>
        <div className="space-y-6">
          <Link href="/post/sample-1" className="flex gap-4 group cursor-pointer block">
            <span className="text-2xl font-black text-gray-100 leading-none group-hover:text-indigo-100 transition-colors">01</span>
            <div>
              <h4 className="text-sm font-bold leading-tight group-hover:underline">Understanding Firebase Security Rules in Production</h4>
              <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">DevOps • 4 min read</p>
            </div>
          </Link>
          <Link href="/post/sample-2" className="flex gap-4 group cursor-pointer block">
            <span className="text-2xl font-black text-gray-100 leading-none group-hover:text-indigo-100 transition-colors">02</span>
            <div>
              <h4 className="text-sm font-bold leading-tight group-hover:underline">Top 10 VS Code Extensions for React Developers</h4>
              <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">Tools • 8 min read</p>
            </div>
          </Link>
          <Link href="/post/sample-3" className="flex gap-4 group cursor-pointer block">
            <span className="text-2xl font-black text-gray-100 leading-none group-hover:text-indigo-100 transition-colors">03</span>
            <div>
              <h4 className="text-sm font-bold leading-tight group-hover:underline">Mastering Tailwind CSS Grid and Flexbox</h4>
              <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-wider">CSS • 6 min read</p>
            </div>
          </Link>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-black uppercase tracking-widest text-black mb-6">Top Categories</h3>
        <div className="flex flex-wrap gap-2">
          {['JavaScript', 'React', 'Career', 'Firebase', 'Node.js'].map(cat => (
            <Link key={cat} href={`/category/${cat.toLowerCase()}`} className="px-3 py-1.5 border border-gray-200 rounded-full text-[10px] font-bold hover:bg-gray-50 transition-colors">
              {cat}
            </Link>
          ))}
          <Link href="/categories" className="px-3 py-1.5 border border-gray-200 rounded-full text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 transition-colors">
            View all
          </Link>
        </div>
      </div>

      <div className="mt-auto pt-8">
        <div className="flex gap-4 text-[10px] font-bold text-gray-400 flex-wrap">
          <Link href="/help" className="hover:text-black">Help</Link>
          <Link href="/privacy" className="hover:text-black">Privacy</Link>
          <Link href="/terms" className="hover:text-black">Terms</Link>
          <Link href="/about" className="hover:text-black">About</Link>
        </div>
      </div>
    </aside>
  );
}

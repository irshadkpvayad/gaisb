'use client';

import Link from 'next/link';

export function Feed() {
  return (
    <main className="flex-1 bg-white overflow-visible p-4 sm:p-8 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black tracking-tight">Today's Spotlight</h1>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-black text-white text-xs font-bold rounded-full cursor-pointer">For You</span>
          <span className="px-3 py-1 text-gray-400 text-xs font-bold rounded-full hover:bg-gray-100 cursor-pointer transition-colors">Following</span>
        </div>
      </div>

      {/* Featured Hero Post */}
      <Link href="/post/featured" className="block relative w-full h-[320px] rounded-[32px] overflow-hidden mb-8 group cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-300"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          style={{ backgroundImage: `url('https://picsum.photos/seed/tech/1000/600')` }}
        ></div>
        <div className="absolute bottom-0 left-0 p-6 sm:p-8 z-20 w-full">
          <div className="flex gap-2 mb-3 flex-wrap">
            <span className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider shadow-sm">Technology</span>
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider shadow-sm border border-white/10">8 min read</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-[1.1] sm:leading-[0.9] max-w-xl tracking-tighter mb-4 group-hover:text-indigo-100 transition-colors">
            The Future of Frontend: React 19 and Beyond.
          </h2>
          <div className="flex items-center gap-3 text-white/80">
            <div className="w-6 h-6 rounded-full bg-gray-300 border border-white/20 overflow-hidden">
               <img src="https://picsum.photos/seed/avatar1/100/100" alt="Sarah Jenkins" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <span className="text-xs font-bold text-white">Sarah Jenkins</span>
            <span className="text-xs opacity-60">•</span>
            <span className="text-xs font-medium opacity-80">May 24, 2024</span>
          </div>
        </div>
      </Link>

      {/* Post Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Link href="/post/sample-1" className="flex gap-4 group cursor-pointer">
          <div className="flex-1 flex flex-col justify-between">
            <div>
               <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 bg-gray-200 rounded-full overflow-hidden">
                    <img src="https://picsum.photos/seed/avatar2/100/100" alt="Alex Rivera" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-700">Alex Rivera</span>
                </div>
                <h3 className="text-lg font-black leading-tight mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">Minimalism in UI: Why less is still more in 2024.</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">Exploring the enduring power of minimalist design principles in modern web applications.</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <span className="text-indigo-500">Design</span>
              <span>•</span>
              <span>5 min</span>
            </div>
          </div>
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-2xl flex-shrink-0 overflow-hidden shadow-sm">
             <img src="https://picsum.photos/seed/design/400/400" alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
          </div>
        </Link>
        
        <Link href="/post/sample-2" className="flex gap-4 group cursor-pointer">
          <div className="flex-1 flex flex-col justify-between">
            <div>
               <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 bg-gray-200 rounded-full overflow-hidden">
                    <img src="https://picsum.photos/seed/avatar3/100/100" alt="Mia Wang" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-700">Mia Wang</span>
                </div>
                <h3 className="text-lg font-black leading-tight mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">Server-Side Rendering: A deep dive into performance.</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">How SSR can drastically improve your Core Web Vitals and user experience.</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <span className="text-green-500">Engineering</span>
              <span>•</span>
              <span>12 min</span>
            </div>
          </div>
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-2xl flex-shrink-0 overflow-hidden shadow-sm">
             <img src="https://picsum.photos/seed/code/400/400" alt="Thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
          </div>
        </Link>
      </div>
    </main>
  );
}

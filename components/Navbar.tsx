'use client';

import Link from 'next/link';
import { Search, PenLine, Bell } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export function Navbar() {
  const { user, appUser, signInWithGoogle, signOut } = useAuth();

  return (
    <nav className="flex items-center w-full justify-between px-8 py-4 border-b border-gray-100 h-[72px] shrink-0 bg-white sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase cursor-pointer">
          Lexis.
        </Link>
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none opacity-40">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            className="bg-gray-50 border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-1 focus:ring-black outline-none transition-all" 
            placeholder="Search articles..." 
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <Link href="/write" className="hidden sm:flex items-center gap-2 text-sm font-bold opacity-70 hover:opacity-100 transition-opacity">
          <PenLine className="w-5 h-5" />
          Write
        </Link>
        
        {user ? (
          <>
            <div className="relative cursor-pointer hover:opacity-80 transition-opacity">
              <Bell className="w-6 h-6 opacity-70 border-white" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            
            <div className="flex items-center gap-2 pl-4 border-l border-gray-100">
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="flex items-center gap-2 outline-none">
                    {appUser?.profilePicture ? (
                      <img src={appUser.profilePicture} alt="Profile" className="w-9 h-9 rounded-full object-cover border border-gray-200" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold uppercase">
                        {appUser?.name?.substring(0,2) || 'US'}
                      </div>
                    )}
                    {appUser?.role === 'admin' && (
                      <span className="text-[10px] font-black bg-black text-white px-2 py-0.5 rounded leading-tight tracking-widest uppercase hidden sm:block">Admin</span>
                    )}
                  </button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                  <DropdownMenu.Content className="min-w-[200px] bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-[60] text-sm animate-in fade-in zoom-in-95" sideOffset={5} align="end">
                    <DropdownMenu.Label className="px-3 py-2 text-xs text-gray-500 font-bold uppercase tracking-widest">{appUser?.email}</DropdownMenu.Label>
                    <DropdownMenu.Item className="px-3 py-2 cursor-pointer hover:bg-gray-50 rounded-lg outline-none font-bold">
                      <Link href="/dashboard" className="w-full block">Dashboard</Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item className="px-3 py-2 cursor-pointer hover:bg-gray-50 rounded-lg outline-none font-bold">
                      <Link href={`/profile/${appUser?.uid}`} className="w-full block">My Profile</Link>
                    </DropdownMenu.Item>
                    {appUser?.role === 'admin' && (
                      <DropdownMenu.Item className="px-3 py-2 cursor-pointer hover:bg-gray-50 rounded-lg outline-none font-bold text-indigo-600">
                        <Link href="/admin" className="w-full block">Admin Panel</Link>
                      </DropdownMenu.Item>
                    )}
                    <DropdownMenu.Separator className="h-[1px] bg-gray-100 my-1" />
                    <DropdownMenu.Item onClick={signOut} className="px-3 py-2 cursor-pointer hover:bg-red-50 text-red-600 rounded-lg outline-none font-bold">
                      Sign Out
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </>
        ) : (
          <button 
            onClick={signInWithGoogle}
            className="bg-black text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-gray-800 transition-colors"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { LayoutDashboard, BookOpen, Clock, BarChart2, Shield, Users, Settings } from 'lucide-react';

export function LeftSidebar() {
  const { appUser } = useAuth();
  
  return (
    <aside className="w-full lg:w-64 lg:border-r border-gray-100 p-6 flex flex-col gap-8 shrink-0 hidden lg:flex sticky top-[72px] h-[calc(100vh-72px)] overflow-y-auto">
      <div>
        <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Personal</h3>
        <ul className="space-y-4">
          <li>
            <Link href="/dashboard" className="flex items-center gap-3 text-sm font-bold text-black hover:opacity-70 transition-opacity">
              <span className="w-1.5 h-1.5 bg-black rounded-full"></span> Dashboard
            </Link>
          </li>
          <li>
            <Link href="/dashboard/stories" className="flex items-center gap-3 text-sm font-medium text-gray-500 opacity-80 hover:opacity-100 transition-opacity">
              <BookOpen className="w-4 h-4" /> My Stories
            </Link>
          </li>
          <li>
            <Link href="/dashboard/reading-list" className="flex items-center gap-3 text-sm font-medium text-gray-500 opacity-80 hover:opacity-100 transition-opacity">
              <Clock className="w-4 h-4" /> Reading List
            </Link>
          </li>
          <li>
            <Link href="/dashboard/analytics" className="flex items-center gap-3 text-sm font-medium text-gray-500 opacity-80 hover:opacity-100 transition-opacity">
              <BarChart2 className="w-4 h-4" /> Analytics
            </Link>
          </li>
        </ul>
      </div>
      
      {appUser?.role === 'admin' && (
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Admin Panel</h3>
          <ul className="space-y-4">
            <li>
              <Link href="/admin/requests" className="flex items-center justify-between text-sm font-medium text-gray-500 hover:text-black transition-colors">
                <span className="flex items-center gap-3"><Shield className="w-4 h-4" /> Post Requests</span>
                <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded text-[10px] font-bold">New</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/users" className="flex items-center gap-3 text-sm font-medium text-gray-500 opacity-80 hover:opacity-100 transition-opacity">
                <Users className="w-4 h-4" /> Manage Users
              </Link>
            </li>
            <li>
              <Link href="/admin/categories" className="flex items-center gap-3 text-sm font-medium text-gray-500 opacity-80 hover:opacity-100 transition-opacity">
                <Settings className="w-4 h-4" /> Category Settings
              </Link>
            </li>
          </ul>
        </div>
      )}
      
      <div className="mt-auto p-4 bg-gray-50 rounded-2xl">
        <p className="text-xs font-bold mb-1">Pro Membership</p>
        <p className="text-[10px] text-gray-500 leading-tight mb-3">Unlock custom domains and deep analytics.</p>
        <button className="w-full py-2 bg-black text-white text-[10px] font-bold rounded-lg hover:bg-gray-800 transition-colors">Upgrade</button>
      </div>
    </aside>
  );
}

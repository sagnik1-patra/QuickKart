import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
        <Outlet />
      </main>

      <BottomNav />
      
      {/* Premium responsive footer */}
      <footer className="border-t border-gray-150 dark:border-slate-850 bg-white dark:bg-slate-900 py-8 hidden md:block transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:flex md:items-center md:justify-between text-xs sm:text-sm text-gray-500 dark:text-slate-400">
          <p>© 2026 QuickKart Inc. Built from scratch with React & Tailwind. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-4 md:mt-0 font-medium">
            <a href="#" className="hover:text-brand transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand transition-colors">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

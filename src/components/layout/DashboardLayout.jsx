import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <Header />

      {/* Body: Sidebar + Main */}
      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Sidebar (shrink-0 so it doesn't collapse) */}
        <aside className="hidden md:block w-64 border-r border-gray-200 dark:border-gray-800">
          <Sidebar />
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

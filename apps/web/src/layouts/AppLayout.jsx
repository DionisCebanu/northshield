import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import MobileBottomNav from '@/components/MobileBottomNav.jsx';
import ErrorBoundary from '@/components/ErrorBoundary.jsx';

export default function AppLayout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-background pb-safe md:pb-0">
      <Header />
      <div className="flex-1 flex flex-col min-w-0">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </div>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

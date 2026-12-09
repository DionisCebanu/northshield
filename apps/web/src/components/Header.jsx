
import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, User } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import TransferMenu from '@/components/TransferMenu.jsx';
import NotificationBell from '@/components/NotificationBell.jsx';

function Header() {
  const location = useLocation();
  const { t } = useTranslation();
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const transferBtnRef = useRef(null);

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    if (path === '/transfer') return location.pathname.startsWith('/transfer');
    if (path === '/fasttransfer') return location.pathname.startsWith('/fasttransfer');
    if (path === '/accounts') return location.pathname.startsWith('/accounts');
    if (path === '/profile') return location.pathname.startsWith('/profile');
    return location.pathname.startsWith(path);
  };

  return (
    <header className="border-b border-border bg-background sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center transition-all duration-200 group-hover:scale-105">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold hidden sm:block">NorthShield Bank</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link to="/">
              <Button variant={isActive('/') ? 'default' : 'ghost'} className="transition-all duration-200 whitespace-nowrap">
                {t('nav.dashboard')}
              </Button>
            </Link>
            <Link to="/accounts">
              <Button variant={isActive('/accounts') ? 'default' : 'ghost'} className="transition-all duration-200 whitespace-nowrap">
                {t('nav.accounts')}
              </Button>
            </Link>
            
            
            <div
            className="relative"
            ref={transferBtnRef}
            onMouseEnter={() => setIsTransferOpen(true)}
            onMouseLeave={() => setIsTransferOpen(false)}
          >
            <Button
              variant={isActive('/transfer') || isActive('/fasttransfer') ? 'default' : 'ghost'}
              className="transition-all duration-200 whitespace-nowrap"
            >
              {t('navigation.transfer')}
            </Button>

            <TransferMenu
              isOpen={isTransferOpen}
              onClose={() => setIsTransferOpen(false)}
              isDesktop
            />
          </div>

            <Link to="/payments">
              <Button variant={isActive('/payments') ? 'default' : 'ghost'} className="transition-all duration-200 whitespace-nowrap">
                {t('nav.payments')}
              </Button>
            </Link>
            <Link to="/investing">
              <Button variant={isActive('/investing') ? 'default' : 'ghost'} className="transition-all duration-200 whitespace-nowrap">
                {t('nav.investing')}
              </Button>
            </Link>
            <Link to="/credit-products">
              <Button variant={isActive('/credit-products') ? 'default' : 'ghost'} className="transition-all duration-200 whitespace-nowrap">
                {t('nav.creditProducts')}
              </Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="hidden md:block">
              <NotificationBell />
            </div>
            <Link to="/profile">
              <Button 
                variant={isActive('/profile') ? 'default' : 'ghost'} 
                size="icon" 
                className="rounded-full transition-all duration-200 active:scale-[0.98]"
              >
                <User className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

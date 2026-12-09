import { ROUTES } from '@/routes/paths.js';

import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Receipt, Wallet, ArrowRightLeft, User } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';
import TransferMenu from '@/components/TransferMenu.jsx';
import NotificationBell from '@/components/NotificationBell.jsx';

function MobileBottomNav() {
  const location = useLocation();
  const { t } = useTranslation();
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const closeTransfer = useCallback(() => setIsTransferOpen(false), []);
  useEffect(closeTransfer, [location.key, closeTransfer]);

  const navItems = [
    { path: ROUTES.DASHBOARD, label: t('nav.home'), icon: Home },
    { path: ROUTES.BILL_PAYMENTS, label: t('nav.payments'), icon: Receipt },
    { path: ROUTES.ACCOUNTS_HUB, label: t('nav.accounts'), icon: Wallet },
    { id: 'transfer', label: t('navigation.transfer'), icon: ArrowRightLeft, isAction: true },
    { path: ROUTES.PROFILE, label: t('nav.profile'), icon: User }
  ];

  const isActive = (item) => {
    if (item.isAction) return isTransferOpen || location.pathname.includes('transfer');
    if (item.path === '/' && location.pathname !== '/') return false;
    if (item.path === '/accounts' && location.pathname.startsWith('/accounts')) return true;
    if (item.path === '/profile' && location.pathname.startsWith('/profile')) return true;
    return location.pathname.startsWith(item.path);
  };

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40 pb-[env(safe-area-inset-bottom)]">
        <nav className="flex items-center justify-around h-16 px-1 relative">
          {/* Floating Notification Bell for Mobile */}
          <div className="absolute -top-12 right-4 bg-background rounded-full shadow-lg border border-border">
            <NotificationBell />
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            
            if (item.isAction) {
              return (
                <button 
                  key={item.id}
                  onClick={() => setIsTransferOpen(true)}
                  className="flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200"
                >
                  <div className={`p-1.5 rounded-full transition-all duration-200 ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                    <Icon className={`w-5 h-5 ${active ? 'fill-primary/20' : ''}`} />
                  </div>
                  <span className={`text-[10px] font-medium ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <Link 
                key={item.path} 
                to={item.path}
                className="flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200"
              >
                <div className={`p-1.5 rounded-full transition-all duration-200 ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                  <Icon className={`w-5 h-5 ${active ? 'fill-primary/20' : ''}`} />
                </div>
                <span className={`text-[10px] font-medium ${active ? 'text-primary' : 'text-muted-foreground'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
      <TransferMenu isOpen={isTransferOpen} onClose={closeTransfer} />
    </>
  );
}

export default MobileBottomNav;

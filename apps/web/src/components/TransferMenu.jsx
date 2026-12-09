import { ROUTES } from '@/routes/paths.js';

import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Zap, Globe, X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

export default function TransferMenu({ isOpen, onClose, isDesktop = false, triggerRef }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (isOpen && e.key === 'Escape') onClose();
    };
    
    const handleClickOutside = (e) => {
      if (isDesktop && isOpen && menuRef.current && !menuRef.current.contains(e.target) && !triggerRef?.current?.contains(e.target)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEsc);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, isDesktop, triggerRef]);

  const options = [
    { 
      id: 'between', 
      path: ROUTES.TRANSFER, 
      icon: ArrowRightLeft, 
      label: t('navigation.transferBetweenAccounts'), 
      desc: 'Move money between your accounts' 
    },
    { 
      id: 'fast', 
      path: ROUTES.FAST_TRANSFER, 
      icon: Zap, 
      label: t('navigation.fastTransfer'), 
      desc: 'Send money instantly locally' 
    },
    { 
      id: 'global', 
      path: ROUTES.GLOBAL_TRANSFER, 
      icon: Globe, 
      label: t('navigation.globalTransfer'), 
      desc: 'Send money internationally' 
    },
  ];

  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };

  if (isDesktop) {
    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            id="desktop-transfer-menu"
            ref={menuRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10, pointerEvents: 'none' }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-72 bg-popover border border-border rounded-xl shadow-lg z-50 overflow-hidden hidden md:block"
          >
            <div className="flex flex-col py-2">
              {options.map(opt => (
                <button 
                  key={opt.id} 
                  onClick={() => handleNavigate(opt.path)} 
                  className="flex items-start gap-3 px-4 py-3 hover:bg-muted transition-colors text-left w-full"
                >
                  <div className="mt-0.5 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <opt.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm text-foreground">{opt.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{opt.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            className="fixed inset-0 bg-black/60 z-[100] md:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%', pointerEvents: 'none' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-background rounded-t-2xl z-[101] pb-safe shadow-2xl md:hidden"
          >
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-semibold text-lg">{t('navigation.transfer')}</h3>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-3">
              {options.map(opt => (
                <button 
                  key={opt.id} 
                  onClick={() => handleNavigate(opt.path)} 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted transition-colors text-left border border-border/50 hover:border-border bg-card"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <opt.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{opt.label}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{opt.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

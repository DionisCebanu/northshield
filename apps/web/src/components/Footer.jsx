import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-secondary text-secondary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold">NorthShield Bank</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <Link to={ROUTES.PRIVACY} className="hover:underline transition-all duration-200">
              {t('nav.privacy')}
            </Link>
            <Link to={ROUTES.TERMS} className="hover:underline transition-all duration-200">
              {t('nav.terms')}
            </Link>
          </div>

          <div className="text-sm text-secondary-foreground/80">
            © 2026 NorthShield Bank. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
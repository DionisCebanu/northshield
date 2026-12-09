import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '@/hooks/useTranslation.js';
import { Button } from '@/components/ui/button';
export default function LegalPlaceholderPage() {
  const { pathname } = useLocation();
  const { t, language } = useTranslation();
  return <main className="flex-1 p-12 text-center"><h1 className="text-2xl font-bold mb-4">{t(pathname === '/privacy' ? 'nav.privacy' : 'nav.terms')}</h1><p className="mb-4">{language === 'fr' ? 'Ce contenu de démonstration n’est pas encore disponible.' : 'This demo content is not available yet.'}</p><Button asChild><Link to={ROUTES.DASHBOARD}>{t('nav.dashboard')}</Link></Button></main>;
}

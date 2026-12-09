import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation.js';
export default function NotFoundPage() {
  const { language } = useTranslation();
  return <main className="flex-1 p-12 text-center"><h1 className="text-2xl font-bold mb-4">{language === 'fr' ? 'Page introuvable' : 'Page not found'}</h1><Button asChild><Link to={ROUTES.DASHBOARD}>{language === 'fr' ? 'Tableau de bord' : 'Return to dashboard'}</Link></Button></main>;
}

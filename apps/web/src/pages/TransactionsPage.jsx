import { generatePath, Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Helmet } from 'react-helmet';
import { useTransfers } from '@/hooks/useTransfers.js';
import { useTranslation } from '@/hooks/useTranslation.js';
import TransactionItem from '@/components/TransactionItem.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
export default function TransactionsPage() {
  const { transactions } = useTransfers();
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  return <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8"><Helmet><title>{t('dashboard.recentActivity')} - NorthShield Bank</title></Helmet><Button asChild variant="ghost" className="mb-4"><Link to={ROUTES.DASHBOARD}>{t('nav.dashboard')}</Link></Button><h1 className="text-3xl font-bold mb-6">{language === 'fr' ? 'Toutes les transactions' : 'All transactions'}</h1><Card><CardContent className="px-8 py-2">{transactions.length ? transactions.map(tx => <TransactionItem key={tx.id} transaction={tx} onClick={() => navigate(generatePath(ROUTES.TRANSACTION_DETAILS, { id: tx.id }))} />) : <p className="py-6">{language === 'fr' ? 'Aucune transaction' : 'No transactions'}</p>}</CardContent></Card></main>;
}

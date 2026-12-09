import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2 } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function TransferSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { accounts } = useAccounts();
  const { t } = useTranslation();

  const transfer = location.state?.transfer;

  if (!transfer) {
    navigate('/transfer');
    return null;
  }

  const sourceAccount = accounts.find(a => a.id === transfer.fromAccountId);
  const destAccount = accounts.find(a => a.id === transfer.toAccountId);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <>
      <Helmet>
        <title>{t('transfer.successTitle')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="shadow-lg border-green-200 overflow-hidden">
                <div className="bg-green-500/10 p-8 text-center border-b border-green-200">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-green-900 mb-2">
                    {t('transfer.successTitle')}
                  </h1>
                  <p className="text-green-800">
                    {t('transfer.successDesc')}
                  </p>
                </div>

                <CardContent className="p-8 space-y-6">
                  <div className="text-center mb-8">
                    <div className="text-sm text-muted-foreground mb-1">{t('transfer.amount')}</div>
                    <div className="text-4xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(transfer.amount)}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">{t('transfer.step1')}</span>
                      <div className="text-right font-medium">
                        {sourceAccount?.accountType} ({sourceAccount?.accountNumber})
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">{t('transfer.step2')}</span>
                      <div className="text-right font-medium">
                        {destAccount?.accountType} ({destAccount?.accountNumber})
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">{t('transfer.date')}</span>
                      <div className="text-right font-medium">
                        {formatDate(transfer.date)}
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">{t('transfer.reference')}</span>
                      <div className="text-right font-mono text-sm text-muted-foreground">
                        {transfer.referenceNumber}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-6">
                    <Button variant="outline" className="flex-1" onClick={() => navigate('/')}>
                      {t('transfer.backToAccounts')}
                    </Button>
                    <Button className="flex-1" onClick={() => navigate(`/account/${transfer.fromAccountId}`)}>
                      {t('transfer.viewHistory')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default TransferSuccessPage;
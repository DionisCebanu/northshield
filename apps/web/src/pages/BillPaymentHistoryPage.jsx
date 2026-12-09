import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import StatusBadge from '@/components/StatusBadge.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, History } from 'lucide-react';
import { useBillPayments } from '@/hooks/useBillPayments.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function BillPaymentHistoryPage() {
  const navigate = useNavigate();
  const { getPaymentsByFilter } = useBillPayments();
  const { t } = useTranslation();
  
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredPayments = getPaymentsByFilter(activeFilter);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  return (
    <>
      <Helmet>
        <title>{t('billPayments.history')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Button
                variant="ghost"
                onClick={() => navigate('/payments')}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('billPayments.backToPayments')}
              </Button>

              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  {t('billPayments.history')}
                </h1>
              </div>

              <div className="w-full overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0">
                <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full min-w-max">
                  <TabsList className="grid grid-cols-4 w-full">
                    <TabsTrigger value="All">{t('billPayments.all')}</TabsTrigger>
                    <TabsTrigger value="Paid">{t('billPayments.paid')}</TabsTrigger>
                    <TabsTrigger value="Pending">{t('billPayments.pending')}</TabsTrigger>
                    <TabsTrigger value="Cancelled">{t('common.cancelled')}</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <Card className="shadow-md">
                <CardContent className="p-0">
                  {filteredPayments.length > 0 ? (
                    <div className="divide-y divide-border">
                      {filteredPayments.map(payment => (
                        <div 
                          key={payment.id} 
                          className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => navigate(`/payments/payment/${payment.id}`)}
                        >
                          <div className="flex-1 min-w-0 pr-4">
                            <div className="font-medium text-lg truncate mb-1">{payment.payeeName}</div>
                            <div className="text-sm text-muted-foreground truncate">
                              {formatDate(payment.date)} • {payment.sourceAccountName}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2 flex-shrink-0">
                            <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              -{formatCurrency(payment.amount)}
                            </div>
                            <StatusBadge status={payment.status} className="text-[10px] px-2 py-0.5 h-5" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                        <History className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{t('billPayments.noPayments')}</h3>
                      <p className="text-muted-foreground max-w-sm mx-auto">
                        {activeFilter === 'All' 
                          ? t('billPayments.noPaymentsDesc')
                          : `No payments match the "${activeFilter}" filter.`}
                      </p>
                    </div>
                  )}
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

export default BillPaymentHistoryPage;
import { ROUTES } from '@/routes/paths.js';
import React, { useState } from 'react';
import { useSafeBack } from '@/routes/useSafeBack.js';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTransfers } from '@/hooks/useTransfers.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function TransactionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goBack = useSafeBack(ROUTES.TRANSACTIONS);
  const { t } = useTranslation();
  const [isDisputing, setIsDisputing] = useState(false);
  const [disputeSubmitted, setDisputeSubmitted] = useState(false);

  const { transactions } = useTransfers();
  const transaction = transactions.find(t => t.id === id);

  if (!transaction) {
    return (
      <>
        <Helmet>
          <title>{t('transactions.notFound')} - NorthShield Bank</title>
        </Helmet>
        <div className="flex-1 flex flex-col bg-background">

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">{t('transactions.notFound')}</h1>
              <Button onClick={() => navigate(ROUTES.DASHBOARD)}>{t('accounts.returnToDashboard')}</Button>
            </div>
          </main>

        </div>
      </>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(Math.abs(amount));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const handleDispute = () => {
    setIsDisputing(true);
  };

  const confirmDispute = () => {
    setDisputeSubmitted(true);
    toast.success(t('transactions.disputeSubmitted'));
  };

  const cancelDispute = () => {
    setIsDisputing(false);
  };

  return (
    <>
      <Helmet>
        <title>{`${transaction.title} - NorthShield Bank`}</title>
        <meta name="description" content={`Transaction details for ${transaction.merchant}`} />
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Button
                variant="ghost"
                onClick={() => goBack()}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>

              <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                {t('transactions.title')}
              </h1>

              {!disputeSubmitted ? (
                <Card className="shadow-lg">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-xl">{transaction.title}</div>
                        <div className="text-sm text-muted-foreground">{transaction.merchant}</div>
                      </div>
                      <Badge variant="outline">{transaction.type}</Badge>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('transactions.amount')}</span>
                        <span className="font-semibold text-lg" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {transaction.type === 'Income' ? '+' : ''}{formatCurrency(transaction.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('transactions.date')}</span>
                        <span className="font-medium">{formatDate(transaction.date)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('transactions.status')}</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          {transaction.status}
                        </Badge>
                      </div>
                      {transaction.description && (
                        <div>
                          <div className="text-muted-foreground mb-1">{t('transactions.description')}</div>
                          <div className="text-sm">{transaction.description}</div>
                        </div>
                      )}
                    </div>

                    {transaction.type === 'Expense' && !isDisputing && (
                      <>
                        <Separator />
                        <Button 
                          variant="outline" 
                          className="w-full transition-all duration-200 active:scale-[0.98]"
                          onClick={handleDispute}
                        >
                          <AlertCircle className="w-4 h-4 mr-2" />
                          {t('transactions.dispute')}
                        </Button>
                      </>
                    )}

                    {isDisputing && (
                      <div className="bg-muted rounded-lg p-4 space-y-3">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="font-medium mb-1">{t('transactions.confirmDispute')}</div>
                            <div className="text-sm text-muted-foreground">
                              {t('transactions.disputeDesc')}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="flex-1 transition-all duration-200 active:scale-[0.98]"
                            onClick={cancelDispute}
                          >
                            {t('common.cancel')}
                          </Button>
                          <Button 
                            className="flex-1 transition-all duration-200 active:scale-[0.98]"
                            onClick={confirmDispute}
                          >
                            {t('transactions.confirmDispute')}
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-lg">
                  <CardContent className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-xl mb-1">{t('transactions.disputeSubmitted')}</div>
                      <div className="text-sm text-muted-foreground max-w-md mx-auto">
                        {t('transactions.disputeSubmittedDesc')}
                      </div>
                    </div>
                    <Button 
                      onClick={() => navigate(ROUTES.DASHBOARD)}
                      className="transition-all duration-200 active:scale-[0.98]"
                    >
                      {t('accounts.returnToDashboard')}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default TransactionDetailsPage;
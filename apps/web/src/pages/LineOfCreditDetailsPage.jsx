
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { creditProducts } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function LineOfCreditDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const product = creditProducts.find(p => p.id === id && p.productType === 'Line of Credit');

  if (!product) {
    return (
      <>
        <Helmet>
          <title>{t('creditProducts.notFound')} - NorthShield Bank</title>
        </Helmet>
        <div className="min-h-screen flex flex-col bg-background">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">{t('creditProducts.notFound')}</h1>
              <Button onClick={() => navigate('/credit-products')}>{t('creditProducts.returnToCredit')}</Button>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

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
      day: 'numeric'
    }).format(date);
  };

  const utilizationPercent = (product.usedAmount / product.creditLimit) * 100;

  return (
    <>
      <Helmet>
        <title>{t('creditProducts.loc')} - NorthShield Bank</title>
        <meta name="description" content="Manage your line of credit account and make payments" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                      {t('creditProducts.loc')}
                    </h1>
                  </div>
                </div>
                <Button 
                  size="lg"
                  onClick={() => navigate('/line-of-credit/pay')}
                >
                  {t('creditProducts.makePayment')}
                </Button>
              </div>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t('creditProducts.accountSummary')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.availableCredit')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.availableCredit)}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        of {formatCurrency(product.creditLimit)} {t('creditProducts.limit')}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.usedAmount')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.usedAmount)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">{t('cards.creditUtilization')}</span>
                      <span className="font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {utilizationPercent.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={utilizationPercent} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.interestRate')}</div>
                      <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{product.interestRate}%</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.minPayment')}</div>
                      <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(product.minimumPayment)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.nextPayment')}</div>
                      <div className="font-semibold">{formatDate(product.nextPaymentDate)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.lastPayment')}</div>
                      <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.paymentInfo.lastPayment)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="text-2xl font-semibold mb-4">{t('creditProducts.recentActivity')}</h2>
                <Card className="shadow-lg">
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      {product.recentActivity.map((activity) => (
                        <div key={activity.id} className="p-4 flex items-center justify-between">
                          <div>
                            <div className="font-medium">{activity.description}</div>
                            <div className="text-sm text-muted-foreground">{formatDate(activity.date)}</div>
                          </div>
                          <div className="text-right">
                            <div className={`font-semibold ${activity.amount > 0 ? 'text-green-600' : 'text-foreground'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {activity.amount > 0 ? '+' : ''}{formatCurrency(activity.amount)}
                            </div>
                            <div className="text-sm text-muted-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {t('creditProducts.balance')}: {formatCurrency(activity.balance)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default LineOfCreditDetailsPage;

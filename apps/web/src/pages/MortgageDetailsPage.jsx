
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Home } from 'lucide-react';
import { creditProducts } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function MortgageDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const product = creditProducts.find(p => p.id === id && p.productType === 'Mortgage');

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

  const amortizationProgress = ((product.amortizationInfo.totalYears * 12 - (product.amortizationInfo.remainingYears * 12 + product.amortizationInfo.remainingMonths)) / (product.amortizationInfo.totalYears * 12)) * 100;

  return (
    <>
      <Helmet>
        <title>{t('creditProducts.mortgage')} - NorthShield Bank</title>
        <meta name="description" content="Manage your mortgage account and view payment details" />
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
                    <Home className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                      {t('creditProducts.mortgage')}
                    </h1>
                  </div>
                </div>
                <Button 
                  size="lg"
                  onClick={() => navigate('/mortgages/pay')}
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
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.remainingBalance')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.balance)}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        of {formatCurrency(product.originalAmount)} {t('creditProducts.original')}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.monthlyPayment')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.paymentAmount)}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {product.paymentFrequency}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">{t('creditProducts.amortization')}</span>
                      <span className="font-medium">
                        {product.amortizationInfo.remainingYears} {t('creditProducts.years')}, {product.amortizationInfo.remainingMonths} {t('creditProducts.months')}
                      </span>
                    </div>
                    <Progress value={amortizationProgress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.interestRate')}</div>
                      <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{product.interestRate}%</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.nextPayment')}</div>
                      <div className="font-semibold">{formatDate(product.nextPaymentDate)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {product.propertyInfo && (
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle>{t('creditProducts.propertyInfo')}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.address')}</div>
                      <div className="font-medium">{product.propertyInfo.address}</div>
                      <div className="text-sm text-muted-foreground">
                        {product.propertyInfo.city}, {product.propertyInfo.province}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('creditProducts.estimatedValue')}</div>
                      <div className="text-2xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.propertyInfo.estimatedValue)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div>
                <h2 className="text-2xl font-semibold mb-4">{t('creditProducts.paymentHistory')}</h2>
                <Card className="shadow-lg">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="text-left p-4 font-medium">{t('creditProducts.date')}</th>
                            <th className="text-right p-4 font-medium">{t('creditProducts.payment')}</th>
                            <th className="text-right p-4 font-medium">{t('creditProducts.principal')}</th>
                            <th className="text-right p-4 font-medium">{t('creditProducts.interest')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {product.paymentHistory.map((payment) => (
                            <tr key={payment.id} className="hover:bg-muted/50 transition-colors duration-200">
                              <td className="p-4">{formatDate(payment.date)}</td>
                              <td className="p-4 text-right font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(payment.amount)}
                              </td>
                              <td className="p-4 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(payment.principal)}
                              </td>
                              <td className="p-4 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(payment.interest)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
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

export default MortgageDetailsPage;

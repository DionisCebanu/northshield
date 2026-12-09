import { generatePath, useParams, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';

import React, { useState } from 'react';
import { useSafeBack } from '@/routes/useSafeBack.js';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, CreditCard, CheckCircle2 } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { creditCards } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function CreditCardPaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goBack = useSafeBack(ROUTES.ACCOUNTS_HUB);
  const { accounts, updateBalance } = useAccounts();
  const { t } = useTranslation();
  const [payments, setPayments] = useLocalStorage('northshield_payments', []);

  const card = creditCards.find(c => c.id === id);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    sourceAccountId: '',
    amount: '',
    paymentType: 'custom' // 'full', 'minimum', 'custom'
  });
  const [errors, setErrors] = useState({});
  const [paymentRecord, setPaymentRecord] = useState(null);

  if (!card) {
    return (
      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">{t('cards.notFound')}</h1>
            <Button onClick={() => navigate(ROUTES.ACCOUNTS_HUB)}>{t('common.back')}</Button>
          </div>
        </main>

      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount || 0);
  };

  const validateStep = () => {
    const newErrors = {};
    
    if (step === 2 && !formData.sourceAccountId) {
      newErrors.sourceAccountId = t('common.required');
    }
    
    if (step === 3) {
      const amountNum = parseFloat(formData.amount);
      const sourceAccount = accounts.find(a => a.id === formData.sourceAccountId);
      
      if (!formData.amount) {
        newErrors.amount = t('common.required');
      } else if (isNaN(amountNum) || amountNum <= 0) {
        newErrors.amount = t('paymentFlow.invalidAmount');
      } else if (sourceAccount && amountNum > sourceAccount.availableBalance) {
        newErrors.amount = t('paymentFlow.insufficientFunds');
      } else if (amountNum > card.currentBalance) {
        newErrors.amount = t('paymentFlow.exceedsBalance');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (step > 1 && step < 5) {
      setStep(prev => prev - 1);
    } else {
      goBack();
    }
  };

  const handleAmountSelection = (type, amount) => {
    setFormData(prev => ({ ...prev, paymentType: type, amount: amount.toString() }));
    setErrors({});
  };

  const handleConfirm = () => {
    const amountNum = parseFloat(formData.amount);
    const sourceAccount = accounts.find(a => a.id === formData.sourceAccountId);
    
    const newPayment = {
      id: `pay-${Date.now()}`,
      productType: 'Credit Card',
      productId: card.id,
      productName: `${card.cardType} •••• ${card.lastFourDigits}`,
      sourceAccountId: sourceAccount.id,
      sourceAccountName: `${sourceAccount.accountType} (${sourceAccount.accountNumber})`,
      amount: amountNum,
      status: 'Completed',
      dateCreated: new Date().toISOString(),
      referenceNumber: `PAY-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`
    };

    // Update balances
    updateBalance(sourceAccount.id, -amountNum);
    
    setPayments(prev => [newPayment, ...prev]);
    setPaymentRecord(newPayment);
    setStep(5);
  };

  const sourceAccount = accounts.find(a => a.id === formData.sourceAccountId);

  return (
    <>
      <Helmet>
        <title>{t('paymentFlow.creditCardTitle')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {step < 5 && (
              <Button
                variant="ghost"
                onClick={handleBack}
                className="mb-6 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {step === 1 ? t('common.back') : t('common.edit')}
              </Button>
            )}

            {step < 5 && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  {t('paymentFlow.creditCardTitle')}
                </h1>
                <p className="text-muted-foreground">
                  {step === 1 ? t('paymentFlow.step1') : 
                   step === 2 ? t('paymentFlow.step2') : 
                   step === 3 ? t('paymentFlow.step3') : 
                   t('paymentFlow.step4')}
                </p>
              </div>
            )}

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {step < 5 ? (
                <Card className="shadow-lg border-border">
                  <CardHeader className="bg-muted/30 border-b border-border">
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-primary" />
                      {card.cardType} •••• {card.lastFourDigits}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    
                    {step === 1 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-xl">
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">{t('paymentFlow.outstandingBalance')}</div>
                            <div className="text-xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {formatCurrency(card.currentBalance)}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">{t('cards.minimumPayment')}</div>
                            <div className="text-xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                              {formatCurrency(card.minimumPayment)}
                            </div>
                          </div>
                        </div>
                        <Button className="w-full" onClick={handleNext}>
                          {t('paymentFlow.continue')}
                        </Button>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>{t('paymentFlow.selectSource')}</Label>
                          <Select 
                            value={formData.sourceAccountId} 
                            onValueChange={(val) => {
                              setFormData(prev => ({ ...prev, sourceAccountId: val }));
                              if (errors.sourceAccountId) setErrors({});
                            }}
                          >
                            <SelectTrigger className={errors.sourceAccountId ? 'border-destructive' : ''}>
                              <SelectValue placeholder={t('paymentFlow.selectSource')} />
                            </SelectTrigger>
                            <SelectContent>
                              {accounts.map(acc => (
                                <SelectItem key={acc.id} value={acc.id}>
                                  <div className="flex justify-between items-center w-full gap-4">
                                    <span>{acc.accountType} ({acc.accountNumber})</span>
                                    <span className="text-muted-foreground">{formatCurrency(acc.availableBalance)}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors.sourceAccountId && <p className="text-sm text-destructive">{errors.sourceAccountId}</p>}
                        </div>
                        <Button className="w-full mt-4" onClick={handleNext}>
                          {t('paymentFlow.continue')}
                        </Button>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Button 
                            variant={formData.paymentType === 'full' ? 'default' : 'outline'}
                            className="h-auto py-4 flex flex-col items-center justify-center gap-1"
                            onClick={() => handleAmountSelection('full', card.currentBalance)}
                          >
                            <span className="text-sm font-normal">{t('paymentFlow.payFullBalance')}</span>
                            <span className="text-lg font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(card.currentBalance)}</span>
                          </Button>
                          <Button 
                            variant={formData.paymentType === 'minimum' ? 'default' : 'outline'}
                            className="h-auto py-4 flex flex-col items-center justify-center gap-1"
                            onClick={() => handleAmountSelection('minimum', card.minimumPayment)}
                          >
                            <span className="text-sm font-normal">{t('paymentFlow.payMinimum')}</span>
                            <span className="text-lg font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(card.minimumPayment)}</span>
                          </Button>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="amount">{t('paymentFlow.customAmount')}</Label>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                            <Input 
                              id="amount" 
                              type="number"
                              step="0.01"
                              value={formData.amount} 
                              onChange={(e) => {
                                setFormData(prev => ({ ...prev, amount: e.target.value, paymentType: 'custom' }));
                                if (errors.amount) setErrors({});
                              }} 
                              placeholder="0.00"
                              className={`pl-7 text-lg ${errors.amount ? 'border-destructive' : ''}`}
                              style={{ fontVariantNumeric: 'tabular-nums' }}
                            />
                          </div>
                          {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                          <p className="text-xs text-muted-foreground">
                            Available in source: {formatCurrency(sourceAccount?.availableBalance)}
                          </p>
                        </div>

                        <Button className="w-full" onClick={handleNext}>
                          {t('paymentFlow.continue')}
                        </Button>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-6">
                        <div className="text-center py-8 bg-muted/30 rounded-2xl">
                          <div className="text-sm text-muted-foreground mb-2">{t('paymentFlow.paymentAmount')}</div>
                          <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                            {formatCurrency(parseFloat(formData.amount))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <span className="text-muted-foreground">{t('paymentFlow.step2')}</span>
                            <div className="text-right font-medium">
                              {sourceAccount?.accountType} ({sourceAccount?.accountNumber})
                            </div>
                          </div>
                          
                          <Separator />
                          
                          <div className="flex justify-between items-start">
                            <span className="text-muted-foreground">To</span>
                            <div className="text-right font-medium">
                              {card.cardType} •••• {card.lastFourDigits}
                            </div>
                          </div>
                        </div>

                        <Button className="w-full" onClick={handleConfirm}>
                          {t('paymentFlow.confirm')}
                        </Button>
                      </div>
                    )}

                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-lg border-green-200 overflow-hidden">
                  <div className="bg-green-500/10 p-8 text-center border-b border-green-200">
                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-green-900 mb-2">
                      {t('paymentFlow.successTitle')}
                    </h1>
                    <p className="text-green-800">
                      {t('paymentFlow.successDesc')}
                    </p>
                  </div>

                  <CardContent className="p-8 space-y-6">
                    <div className="text-center mb-8">
                      <div className="text-sm text-muted-foreground mb-1">{t('paymentFlow.paymentAmount')}</div>
                      <div className="text-4xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(paymentRecord?.amount)}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="text-muted-foreground">{t('paymentFlow.step2')}</span>
                        <div className="text-right font-medium">
                          {paymentRecord?.sourceAccountName}
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between items-start">
                        <span className="text-muted-foreground">To</span>
                        <div className="text-right font-medium">
                          {paymentRecord?.productName}
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between items-start">
                        <span className="text-muted-foreground">{t('paymentFlow.reference')}</span>
                        <div className="text-right font-mono text-sm text-muted-foreground">
                          {paymentRecord?.referenceNumber}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button className="w-full" onClick={() => navigate(generatePath(ROUTES.CREDIT_CARD_DETAILS, { id: card.id }))}>
                        {t('paymentFlow.backToAccount')}
                      </Button>
                    </div>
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

export default CreditCardPaymentPage;

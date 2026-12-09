import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ArrowRightLeft } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useTransfers } from '@/hooks/useTransfers.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function TransferPage() {
  const navigate = useNavigate();
  const { accounts } = useAccounts();
  const { createTransfer } = useTransfers();
  const { t } = useTranslation();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fromAccountId: '',
    toAccountId: '',
    amount: '',
    note: ''
  });
  const [errors, setErrors] = useState({});

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount || 0);
  };

  const validateStep = () => {
    const newErrors = {};
    
    if (step === 1 && !formData.fromAccountId) {
      newErrors.fromAccountId = t('transfer.required');
    }
    
    if (step === 2) {
      if (!formData.toAccountId) {
        newErrors.toAccountId = t('transfer.required');
      } else if (formData.fromAccountId === formData.toAccountId) {
        newErrors.toAccountId = t('transfer.sameAccount');
      }
    }
    
    if (step === 3) {
      const amountNum = parseFloat(formData.amount);
      const sourceAccount = accounts.find(a => a.id === formData.fromAccountId);
      
      if (!formData.amount) {
        newErrors.amount = t('transfer.required');
      } else if (isNaN(amountNum) || amountNum <= 0) {
        newErrors.amount = t('transfer.invalidAmount');
      } else if (sourceAccount && amountNum > sourceAccount.availableBalance) {
        newErrors.amount = t('transfer.insufficientFunds');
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
    if (step > 1) {
      setStep(prev => prev - 1);
    } else {
      navigate('/');
    }
  };

  const handleConfirm = () => {
    const amountNum = parseFloat(formData.amount);
    const transfer = createTransfer(
      formData.fromAccountId,
      formData.toAccountId,
      amountNum,
      formData.note
    );
    
    navigate('/transfer/success', { state: { transfer } });
  };

  const sourceAccount = accounts.find(a => a.id === formData.fromAccountId);
  const destAccount = accounts.find(a => a.id === formData.toAccountId);

  return (
    <>
      <Helmet>
        <title>{t('transfer.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {step === 1 ? t('dashboard.accounts') : t('transfer.edit')}
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                {t('transfer.title')}
              </h1>
              <p className="text-muted-foreground">
                {step === 1 ? t('transfer.step1') : 
                 step === 2 ? t('transfer.step2') : 
                 step === 3 ? t('transfer.step3') : 
                 t('transfer.step4')}
              </p>
            </div>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="transfer-card">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle className="flex items-center gap-2">
                    <ArrowRightLeft className="w-5 h-5 text-primary" />
                    {step === 4 ? t('transfer.step4') : t('transfer.subtitle')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  
                  {step === 1 && (
                    <div className="space-y-4">
                      <div className="space-y-2 ft-form-field">
                        <Label>{t('transfer.selectSource')}</Label>
                        <Select 
                          value={formData.fromAccountId} 
                          onValueChange={(val) => {
                            setFormData(prev => ({ ...prev, fromAccountId: val }));
                            if (errors.fromAccountId) setErrors({});
                          }}
                        >
                          <SelectTrigger className={errors.fromAccountId ? 'border-destructive' : ''}>
                            <SelectValue placeholder={t('transfer.selectSource')} />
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
                        {errors.fromAccountId && <p className="text-sm text-destructive">{errors.fromAccountId}</p>}
                      </div>
                      <Button className="w-full mt-4" onClick={handleNext}>
                        {t('transfer.continue')}
                      </Button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-xl mb-4">
                        <div className="text-sm text-muted-foreground mb-1">{t('transfer.step1')}</div>
                        <div className="font-medium">{sourceAccount?.accountType} ({sourceAccount?.accountNumber})</div>
                        <div className="text-sm text-muted-foreground">{formatCurrency(sourceAccount?.availableBalance)} available</div>
                      </div>

                      <div className="space-y-2 ft-form-field">
                        <Label>{t('transfer.selectDestination')}</Label>
                        <Select 
                          value={formData.toAccountId} 
                          onValueChange={(val) => {
                            setFormData(prev => ({ ...prev, toAccountId: val }));
                            if (errors.toAccountId) setErrors({});
                          }}
                        >
                          <SelectTrigger className={errors.toAccountId ? 'border-destructive' : ''}>
                            <SelectValue placeholder={t('transfer.selectDestination')} />
                          </SelectTrigger>
                          <SelectContent>
                            {accounts.map(acc => (
                              <SelectItem key={acc.id} value={acc.id} disabled={acc.id === formData.fromAccountId}>
                                <div className="flex justify-between items-center w-full gap-4">
                                  <span>{acc.accountType} ({acc.accountNumber})</span>
                                  <span className="text-muted-foreground">{formatCurrency(acc.availableBalance)}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.toAccountId && <p className="text-sm text-destructive">{errors.toAccountId}</p>}
                      </div>
                      <Button className="w-full mt-4" onClick={handleNext}>
                        {t('transfer.continue')}
                      </Button>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-xl">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">{t('transfer.step1')}</div>
                          <div className="font-medium text-sm">{sourceAccount?.accountType}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">{t('transfer.step2')}</div>
                          <div className="font-medium text-sm">{destAccount?.accountType}</div>
                        </div>
                      </div>

                      <div className="space-y-2 ft-form-field">
                        <Label htmlFor="amount">{t('transfer.amount')}</Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                          <Input 
                            id="amount" 
                            type="number"
                            step="0.01"
                            value={formData.amount} 
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, amount: e.target.value }));
                              if (errors.amount) setErrors({});
                            }} 
                            placeholder="0.00"
                            className={`pl-7 text-lg ${errors.amount ? 'border-destructive' : ''}`}
                            style={{ fontVariantNumeric: 'tabular-nums' }}
                          />
                        </div>
                        {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                        <p className="text-xs text-muted-foreground">
                          Available: {formatCurrency(sourceAccount?.availableBalance)}
                        </p>
                      </div>

                      <div className="space-y-2 ft-form-field">
                        <Label htmlFor="note">{t('transfer.memo')}</Label>
                        <Input 
                          id="note" 
                          value={formData.note} 
                          onChange={(e) => setFormData(prev => ({ ...prev, note: e.target.value }))} 
                          placeholder="Optional note"
                        />
                      </div>

                      <Button className="w-full" onClick={handleNext}>
                        {t('transfer.continue')}
                      </Button>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <div className="text-center py-8 bg-muted/30 rounded-2xl">
                        <div className="text-sm text-muted-foreground mb-2">{t('transfer.amount')}</div>
                        <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {formatCurrency(parseFloat(formData.amount))}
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

                        {formData.note && (
                          <>
                            <Separator />
                            <div className="flex justify-between items-start">
                              <span className="text-muted-foreground">{t('transfer.memo')}</span>
                              <div className="text-right font-medium max-w-[60%] text-balance">
                                "{formData.note}"
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <Button className="w-full" onClick={handleConfirm}>
                        {t('transfer.confirm')}
                      </Button>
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

export default TransferPage;
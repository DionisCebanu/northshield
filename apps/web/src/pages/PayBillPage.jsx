import { generatePath, useParams, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import AccountSelector from '@/components/AccountSelector.jsx';
import PaymentAmountInput from '@/components/PaymentAmountInput.jsx';
import PaymentConfirmationCard from '@/components/PaymentConfirmationCard.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { usePayees } from '@/hooks/usePayees.js';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useBillPayments } from '@/hooks/useBillPayments.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function PayBillPage() {
  const { payeeId } = useParams();
  const navigate = useNavigate();
  const { getPayee, updateLastPaymentDate } = usePayees();
  const { accounts, updateBalance } = useAccounts();
  const { addPayment } = useBillPayments();
  const { t } = useTranslation();

  const [step, setStep] = useState(1);
  const [payee, setPayee] = useState(null);
  const [formData, setFormData] = useState({
    accountId: accounts[0]?.id || '',
    amount: '',
    note: ''
  });
  const [errors, setErrors] = useState({});
  const [paymentResult, setPaymentResult] = useState(null);

  useEffect(() => {
    const foundPayee = getPayee(payeeId);
    if (foundPayee) {
      if (foundPayee.status !== 'Active') {
        toast.error('Cannot pay a stopped payee');
        navigate(ROUTES.BILL_PAYMENTS, { replace: true });
      } else {
        setPayee(foundPayee);
      }
    } else {
      toast.error('Payee not found');
      navigate(ROUTES.BILL_PAYMENTS, { replace: true });
    }
  }, [payeeId, getPayee, navigate]);

  const selectedAccount = accounts.find(a => a.id === formData.accountId);

  const handleAmountChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, amount: val }));
    
    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: null }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 2) {
      const amountNum = parseFloat(formData.amount);
      if (!formData.amount) {
        newErrors.amount = t('common.required');
      } else if (isNaN(amountNum) || amountNum <= 0) {
        newErrors.amount = t('common.invalidAmount');
      } else if (selectedAccount && amountNum > selectedAccount.availableBalance) {
        newErrors.amount = t('common.insufficientFunds');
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
      navigate(ROUTES.BILL_PAYMENTS);
    }
  };

  const handleConfirm = () => {
    const amountNum = parseFloat(formData.amount);
    
    // 1. Update account balance
    updateBalance(formData.accountId, -amountNum);
    
    // 2. Update payee last payment date
    updateLastPaymentDate(payeeId, new Date().toISOString());
    
    // 3. Create payment record
    const payment = addPayment({
      payeeId: payee.id,
      payeeName: payee.nickname || payee.billerName,
      billerName: payee.billerName,
      accountNumber: payee.accountNumber,
      sourceAccountId: selectedAccount.id,
      sourceAccountName: selectedAccount.accountType,
      sourceAccountNumber: selectedAccount.accountNumber,
      amount: amountNum,
      note: formData.note
    });

    setPaymentResult(payment);
    setStep(3); // Success step
    toast.success(t('billPayments.paymentSuccess'));
  };

  if (!payee) return <main className="flex-1 p-8 text-center" role="status">Loading… / Chargement…</main>;

  return (
    <>
      <Helmet>
        <title>{t('billPayments.payBill')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {step < 3 && (
              <Button
                variant="ghost"
                onClick={handleBack}
                className="mb-6 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {step === 1 ? t('billPayments.backToPayments') : t('common.change')}
              </Button>
            )}

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                {step === 1 ? t('billPayments.payBill') : step === 2 ? t('billPayments.reviewPayment') : t('billPayments.paymentSuccess')}
              </h1>
              <p className="text-muted-foreground">
                {step === 1 ? t('billPayments.step2') : step === 2 ? t('billPayments.step4') : t('billPayments.step5')}
              </p>
            </div>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <Card className="shadow-md">
                  <CardHeader className="bg-muted/30 border-b border-border">
                    <CardTitle>{t('billPayments.payeeDetails')}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <div className="font-medium text-lg">{payee.nickname || payee.billerName}</div>
                      <div className="text-sm text-muted-foreground">{payee.billerName}</div>
                      <div className="text-sm text-muted-foreground masked-account mt-1">{payee.accountNumber}</div>
                    </div>

                    <AccountSelector 
                      accounts={accounts}
                      value={formData.accountId}
                      onChange={(val) => setFormData(prev => ({ ...prev, accountId: val }))}
                    />

                    <PaymentAmountInput 
                      value={formData.amount}
                      onChange={handleAmountChange}
                      error={errors.amount}
                      availableBalance={selectedAccount?.availableBalance}
                    />

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="note">{t('billPayments.notes')}</Label>
                      <Input 
                        id="note" 
                        value={formData.note} 
                        onChange={(e) => setFormData(prev => ({ ...prev, note: e.target.value }))} 
                        placeholder="Optional note for your records"
                      />
                    </div>

                    <Button 
                      className="w-full mt-4" 
                      onClick={handleNext}
                      disabled={!formData.amount || parseFloat(formData.amount) <= 0}
                    >
                      {t('common.continue')}
                    </Button>
                  </CardContent>
                </Card>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <PaymentConfirmationCard 
                    payee={payee}
                    account={selectedAccount}
                    amount={parseFloat(formData.amount)}
                    note={formData.note}
                  />
                  <Button className="w-full" onClick={handleConfirm}>
                    {t('billPayments.confirmPayment')}
                  </Button>
                </div>
              )}

              {step === 3 && paymentResult && (
                <Card className="shadow-lg border-green-200">
                  <CardContent className="p-8 text-center space-y-6">
                    <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{t('billPayments.paymentSuccess')}</h2>
                      <p className="text-muted-foreground">
                        Your payment of ${parseFloat(formData.amount).toFixed(2)} to {payee.nickname || payee.billerName} has been processed.
                      </p>
                    </div>

                    <div className="bg-muted/30 p-4 rounded-xl inline-block mx-auto">
                      <div className="text-sm text-muted-foreground mb-1">{t('billPayments.referenceNumber')}</div>
                      <div className="font-mono font-medium">{paymentResult.referenceNumber}</div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button variant="outline" className="flex-1" onClick={() => navigate(ROUTES.BILL_PAYMENTS)}>
                        {t('billPayments.backToPayments')}
                      </Button>
                      <Button className="flex-1" onClick={() => navigate(generatePath(ROUTES.BILL_PAYMENT_DETAILS, { paymentId: paymentResult.id }))}>
                        {t('billPayments.viewHistory')}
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

export default PayBillPage;
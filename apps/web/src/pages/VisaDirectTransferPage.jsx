import React, { useState, useEffect } from 'react';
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
import { ArrowLeft, CreditCard, CheckCircle2, XCircle } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import { useCardValidation } from '@/hooks/useCardValidation.js';
import { accounts } from '@/data/mockData.js';

function VisaDirectTransferPage() {
  const navigate = useNavigate();
  const { selectedCountry, setTransferFormData } = useGlobalTransfer();
  const { validateVISACard } = useCardValidation();

  useEffect(() => {
    if (!selectedCountry) {
      navigate('/fasttransfer/global/new');
    }
  }, [selectedCountry, navigate]);

  const [formData, setFormData] = useState({
    recipientName: '',
    cardNumber: '',
    amount: '',
    sourceAccountId: accounts[0]?.id || '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [cardValidation, setCardValidation] = useState({ isValid: false, error: null, touched: false });

  const handleCardChange = (e) => {
    // Format card number with spaces
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += value[i];
    }
    
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
    
    if (value.length >= 13) {
      const validation = validateVISACard(value);
      setCardValidation({ ...validation, touched: true });
    } else {
      setCardValidation({ isValid: false, error: null, touched: value.length > 0 });
    }
    
    if (errors.cardNumber) setErrors(prev => ({ ...prev, cardNumber: null }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, sourceAccountId: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.recipientName.trim()) newErrors.recipientName = 'Recipient name is required';
    
    if (!cardValidation.isValid) {
      newErrors.cardNumber = cardValidation.error || 'Valid VISA card number is required';
    }
    
    const amountNum = parseFloat(formData.amount);
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const sourceAccount = accounts.find(a => a.id === formData.sourceAccountId);
      setTransferFormData({
        ...formData,
        sourceAccount,
        estimatedDelivery: 'Within 30 minutes'
      });
      navigate('/fasttransfer/global/confirm');
    }
  };

  if (!selectedCountry) return null;

  return (
    <>
      <Helmet>
        <title>VISA Direct Details - Global Transfer</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/fasttransfer/global/method')}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                VISA Direct Details
              </h1>
              <p className="text-muted-foreground">Enter the recipient's VISA card information</p>
            </div>

            <Card className="shadow-lg">
              <CardHeader className="bg-muted/30 border-b border-border flex flex-row items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">Transfer to {selectedCountry.name}</CardTitle>
                  <div className="text-sm text-muted-foreground">Currency: {selectedCountry.currency}</div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-medium text-lg">Recipient Information</h3>
                    
                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="recipientName">Full Name <span className="text-destructive">*</span></Label>
                      <Input 
                        id="recipientName" 
                        name="recipientName" 
                        value={formData.recipientName} 
                        onChange={handleChange} 
                        placeholder="As it appears on their card"
                        className={errors.recipientName ? 'border-destructive' : ''}
                      />
                      {errors.recipientName && <p className="text-sm text-destructive">{errors.recipientName}</p>}
                    </div>

                    <div className="space-y-2 ft-form-field relative">
                      <Label htmlFor="cardNumber">VISA Card Number <span className="text-destructive">*</span></Label>
                      <div className="relative">
                        <Input 
                          id="cardNumber" 
                          name="cardNumber" 
                          value={formData.cardNumber} 
                          onChange={handleCardChange} 
                          placeholder="4000 0000 0000 0000"
                          maxLength={23} // 19 digits + 4 spaces
                          className={`pr-10 ${errors.cardNumber || (cardValidation.touched && !cardValidation.isValid && formData.cardNumber.length > 14) ? 'border-destructive' : ''} ${cardValidation.isValid ? 'border-green-500 focus-visible:ring-green-500/20' : ''}`}
                          style={{ fontVariantNumeric: 'tabular-nums' }}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          {cardValidation.isValid && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                          {cardValidation.touched && !cardValidation.isValid && formData.cardNumber.length > 14 && <XCircle className="w-5 h-5 text-destructive" />}
                        </div>
                      </div>
                      {(errors.cardNumber || (cardValidation.touched && !cardValidation.isValid && formData.cardNumber.length > 14)) && (
                        <p className="text-sm text-destructive">{errors.cardNumber || cardValidation.error}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border space-y-4">
                    <h3 className="font-medium text-lg">Transfer Details</h3>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="sourceAccountId">From Account</Label>
                      <Select value={formData.sourceAccountId} onValueChange={handleSelectChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select account" />
                        </SelectTrigger>
                        <SelectContent>
                          {accounts.map(acc => (
                            <SelectItem key={acc.id} value={acc.id}>
                              {acc.accountType} ({acc.accountNumber}) - ${acc.availableBalance.toFixed(2)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="amount">Amount (CAD) <span className="text-destructive">*</span></Label>
                      <Input 
                        id="amount" 
                        name="amount" 
                        type="number"
                        step="0.01"
                        value={formData.amount} 
                        onChange={handleChange} 
                        placeholder="0.00"
                        className={`text-lg ${errors.amount ? 'border-destructive' : ''}`}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      />
                      {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                    </div>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="message">Message (Optional)</Label>
                      <Input 
                        id="message" 
                        name="message" 
                        value={formData.message} 
                        onChange={handleChange} 
                        placeholder="Reason for transfer"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="button" variant="outline" className="flex-1" onClick={() => navigate('/fasttransfer/global/method')}>
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" disabled={formData.cardNumber.length > 0 && !cardValidation.isValid}>
                      Review Transfer
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default VisaDirectTransferPage;
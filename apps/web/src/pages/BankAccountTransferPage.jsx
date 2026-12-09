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
import { ArrowLeft, Building2 } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import { accounts } from '@/data/mockData.js';

function BankAccountTransferPage() {
  const navigate = useNavigate();
  const { selectedCountry, setTransferFormData } = useGlobalTransfer();

  useEffect(() => {
    if (!selectedCountry) {
      navigate('/fasttransfer/global/new');
    }
  }, [selectedCountry, navigate]);

  const [formData, setFormData] = useState({
    recipientName: '',
    bankName: '',
    accountNumber: '',
    routingCode: '',
    amount: '',
    sourceAccountId: accounts[0]?.id || '',
    message: ''
  });
  const [errors, setErrors] = useState({});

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
    if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required';
    if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
    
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
        estimatedDelivery: '1-3 business days'
      });
      navigate('/fasttransfer/global/confirm');
    }
  };

  if (!selectedCountry) return null;

  const isIBANCountry = ['EUR', 'GBP'].includes(selectedCountry.currency);

  return (
    <>
      <Helmet>
        <title>Bank Account Details - Global Transfer</title>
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
                Bank Account Details
              </h1>
              <p className="text-muted-foreground">Enter the recipient's bank information</p>
            </div>

            <Card className="shadow-lg">
              <CardHeader className="bg-muted/30 border-b border-border flex flex-row items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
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
                        placeholder="As it appears on their bank account"
                        className={errors.recipientName ? 'border-destructive' : ''}
                      />
                      {errors.recipientName && <p className="text-sm text-destructive">{errors.recipientName}</p>}
                    </div>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="bankName">Bank Name <span className="text-destructive">*</span></Label>
                      <Input 
                        id="bankName" 
                        name="bankName" 
                        value={formData.bankName} 
                        onChange={handleChange} 
                        placeholder="e.g. Barclays, Chase"
                        className={errors.bankName ? 'border-destructive' : ''}
                      />
                      {errors.bankName && <p className="text-sm text-destructive">{errors.bankName}</p>}
                    </div>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="accountNumber">Account Number <span className="text-destructive">*</span></Label>
                      <Input 
                        id="accountNumber" 
                        name="accountNumber" 
                        value={formData.accountNumber} 
                        onChange={handleChange} 
                        placeholder="Account number"
                        className={errors.accountNumber ? 'border-destructive' : ''}
                      />
                      {errors.accountNumber && <p className="text-sm text-destructive">{errors.accountNumber}</p>}
                    </div>

                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="routingCode">{isIBANCountry ? 'IBAN / BIC' : 'Routing Number'} (Optional)</Label>
                      <Input 
                        id="routingCode" 
                        name="routingCode" 
                        value={formData.routingCode} 
                        onChange={handleChange} 
                        placeholder={isIBANCountry ? 'International Bank Account Number' : 'Local routing code'}
                      />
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
                    <Button type="submit" className="flex-1">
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

export default BankAccountTransferPage;
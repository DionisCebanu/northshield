import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import MaskedCardDisplay from '@/components/MaskedCardDisplay.jsx';
import MaskedAccountDisplay from '@/components/MaskedAccountDisplay.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Globe, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';

function TransferConfirmationPage() {
  const navigate = useNavigate();
  const { getCurrentTransfer, addGlobalTransfer, clearGlobalTransferState } = useGlobalTransfer();
  
  const { country, method, formData } = getCurrentTransfer();

  useEffect(() => {
    if (!country || !method || !formData) {
      navigate('/fasttransfer/global');
    }
  }, [country, method, formData, navigate]);

  if (!country || !method || !formData) return null;

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: currency || 'CAD'
    }).format(amount);
  };

  const handleConfirm = () => {
    addGlobalTransfer({
      recipientName: formData.recipientName,
      destinationCountry: country.name,
      destinationCountryCode: country.code,
      transferMethod: method,
      amount: formData.amount,
      currency: country.currency,
      sourceAccountId: formData.sourceAccount.id,
      message: formData.message,
      bankDetails: method === 'bankAccount' ? {
        bankName: formData.bankName,
        accountNumber: formData.accountNumber,
        routingCode: formData.routingCode
      } : null,
      cardDetails: method === 'visaDirect' ? {
        cardNumber: formData.cardNumber
      } : null,
      estimatedDeliveryTime: formData.estimatedDelivery
    });

    toast.success(`Global transfer to ${formData.recipientName} initiated`);
    clearGlobalTransferState();
    navigate('/fasttransfer/global');
  };

  const handleEdit = () => {
    if (method === 'bankAccount') {
      navigate('/fasttransfer/global/bank-account');
    } else {
      navigate('/fasttransfer/global/visa-direct');
    }
  };

  return (
    <>
      <Helmet>
        <title>Review Transfer - Global Transfer</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={handleEdit}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Edit
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                Review & Confirm
              </h1>
              <p className="text-muted-foreground">Please review the details before sending</p>
            </div>

            <Card className="shadow-lg">
              <CardHeader className="bg-muted/30 border-b border-border">
                <CardTitle>Transfer Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="text-center py-8 bg-muted/30 rounded-2xl">
                  <div className="text-sm text-muted-foreground mb-2">Amount to send</div>
                  <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(formData.amount, 'CAD')}
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-background rounded-full border border-border text-sm">
                    <Globe className="w-4 h-4 text-muted-foreground" />
                    <span>To {country.name} ({country.currency})</span>
                    <span className="text-lg leading-none">{country.flag}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-muted-foreground">Recipient</span>
                    <div className="text-right font-medium">
                      {formData.recipientName}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between items-start">
                    <span className="text-muted-foreground">Destination</span>
                    <div className="text-right">
                      {method === 'visaDirect' ? (
                        <MaskedCardDisplay cardNumber={formData.cardNumber} />
                      ) : (
                        <MaskedAccountDisplay accountNumber={formData.accountNumber} bankName={formData.bankName} />
                      )}
                    </div>
                  </div>

                  <Separator />
                  
                  <div className="flex justify-between items-start">
                    <span className="text-muted-foreground">From Account</span>
                    <div className="text-right font-medium">
                      {formData.sourceAccount.accountType} ({formData.sourceAccount.accountNumber})
                    </div>
                  </div>

                  {formData.message && (
                    <>
                      <Separator />
                      <div className="flex justify-between items-start">
                        <span className="text-muted-foreground">Message</span>
                        <div className="text-right font-medium max-w-[60%] text-balance">
                          "{formData.message}"
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />
                  
                  <div className="bg-blue-500/10 p-4 rounded-xl flex gap-3 items-start">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-blue-900 mb-1">Estimated Delivery</div>
                      <div className="text-sm text-blue-800">{formData.estimatedDelivery}</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6">
                  <Button type="button" variant="outline" className="flex-1" onClick={handleEdit}>
                    Edit
                  </Button>
                  <Button type="button" className="flex-1" onClick={handleConfirm}>
                    Confirm Transfer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default TransferConfirmationPage;
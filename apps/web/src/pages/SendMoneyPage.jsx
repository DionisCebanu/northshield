import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import RecipientSelector from '@/components/RecipientSelector.jsx';
import RecipientForm from '@/components/RecipientForm.jsx';
import TransferDetailsForm from '@/components/TransferDetailsForm.jsx';
import TransferConfirmation from '@/components/TransferConfirmation.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useFastTransfer } from '@/contexts/FastTransferContext.jsx';

function SendMoneyPage() {
  const navigate = useNavigate();
  const { recipients, addRecipient, addTransfer } = useFastTransfer();
  
  const [step, setStep] = useState(1);
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  const [transferDetails, setTransferDetails] = useState(null);

  const handleSelectRecipient = (recipient) => {
    setSelectedRecipient(recipient);
    setStep(3);
  };

  const handleAddNewRecipient = () => {
    setStep(2);
  };

  const handleSaveNewRecipient = (data) => {
    const newRecipient = addRecipient(data);
    setSelectedRecipient(newRecipient);
    setStep(3);
  };

  const handleTransferDetailsSubmit = (details) => {
    setTransferDetails(details);
    setStep(4);
  };

  const handleConfirmTransfer = () => {
    const status = transferDetails.securityQuestion ? 'Pending' : 'Sent';
    
    addTransfer({
      recipientId: selectedRecipient.id,
      recipientName: selectedRecipient.nickname || selectedRecipient.fullName,
      amount: transferDetails.amount,
      type: 'Sent',
      status: status,
      accountId: transferDetails.account.id,
      accountName: transferDetails.account.accountType,
      message: transferDetails.message,
      securityQuestion: transferDetails.securityQuestion,
      securityAnswer: transferDetails.securityAnswer
    });

    toast.success(`Money sent to ${selectedRecipient.nickname || selectedRecipient.fullName}`);
    navigate('/fasttransfer');
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return 'Choose Recipient';
      case 2: return 'New Recipient';
      case 3: return 'Transfer Details';
      case 4: return 'Review & Confirm';
      default: return '';
    }
  };

  const handleBack = () => {
    if (step === 1) navigate('/fasttransfer');
    else if (step === 2) setStep(1);
    else if (step === 3) setStep(1);
    else if (step === 4) setStep(3);
  };

  return (
    <>
      <Helmet>
        <title>Send Money - NorthShield Bank</title>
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
              Back
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                Send Money
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className={step >= 1 ? 'text-primary font-medium' : ''}>Recipient</span>
                <span>›</span>
                <span className={step >= 3 ? 'text-primary font-medium' : ''}>Details</span>
                <span>›</span>
                <span className={step >= 4 ? 'text-primary font-medium' : ''}>Confirm</span>
              </div>
            </div>

            <Card className="shadow-lg overflow-hidden">
              <CardHeader className="bg-muted/30 border-b border-border">
                <CardTitle>{getStepTitle()}</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step === 1 && (
                      <RecipientSelector 
                        recipients={recipients} 
                        onSelect={handleSelectRecipient} 
                        onAddNew={handleAddNewRecipient} 
                      />
                    )}
                    {step === 2 && (
                      <RecipientForm 
                        onSubmit={handleSaveNewRecipient} 
                        onCancel={() => setStep(1)} 
                      />
                    )}
                    {step === 3 && (
                      <TransferDetailsForm 
                        recipient={selectedRecipient} 
                        onSubmit={handleTransferDetailsSubmit} 
                        onBack={() => setStep(1)} 
                      />
                    )}
                    {step === 4 && (
                      <TransferConfirmation 
                        details={transferDetails} 
                        recipient={selectedRecipient} 
                        onConfirm={handleConfirmTransfer} 
                        onEdit={() => setStep(3)} 
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default SendMoneyPage;
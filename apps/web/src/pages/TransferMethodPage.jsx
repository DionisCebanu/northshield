import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TransferMethodCard from '@/components/TransferMethodCard.jsx';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2, CreditCard } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';

function TransferMethodPage() {
  const navigate = useNavigate();
  const { selectedCountry, setSelectedTransferMethod } = useGlobalTransfer();


  const handleSelectMethod = (method) => {
    setSelectedTransferMethod(method);
    if (method === 'bankAccount') {
      navigate(ROUTES.BANK_ACCOUNT_TRANSFER);
    } else {
      navigate(ROUTES.VISA_DIRECT_TRANSFER);
    }
  };

  if (!selectedCountry) return <Navigate to={ROUTES.COUNTRY_SELECTION} replace />;

  return (
    <>
      <Helmet>
        <title>Transfer Method - Global Transfer</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate(ROUTES.COUNTRY_SELECTION)}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl leading-none">{selectedCountry.flag}</span>
                <h1 className="text-3xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                  Sending to {selectedCountry.name}
                </h1>
              </div>
              <p className="text-muted-foreground">How would you like to deliver the funds?</p>
            </div>

            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <TransferMethodCard
                title="VISA Direct"
                description="Send directly to an eligible VISA debit or credit card. Funds typically arrive within 30 minutes."
                icon={CreditCard}
                recommended={true}
                onClick={() => handleSelectMethod('visaDirect')}
              />
              
              <TransferMethodCard
                title="Bank Account"
                description="Send directly to a local bank account. Funds typically arrive in 1-3 business days."
                icon={Building2}
                onClick={() => handleSelectMethod('bankAccount')}
              />
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default TransferMethodPage;
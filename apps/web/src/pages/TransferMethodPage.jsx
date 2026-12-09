import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TransferMethodCard from '@/components/TransferMethodCard.jsx';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2, CreditCard } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';

function TransferMethodPage() {
  const navigate = useNavigate();
  const { selectedCountry, setSelectedTransferMethod } = useGlobalTransfer();

  useEffect(() => {
    if (!selectedCountry) {
      navigate('/fasttransfer/global/new');
    }
  }, [selectedCountry, navigate]);

  const handleSelectMethod = (method) => {
    setSelectedTransferMethod(method);
    if (method === 'bankAccount') {
      navigate('/fasttransfer/global/bank-account');
    } else {
      navigate('/fasttransfer/global/visa-direct');
    }
  };

  if (!selectedCountry) return null;

  return (
    <>
      <Helmet>
        <title>Transfer Method - Global Transfer</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/fasttransfer/global/new')}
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

        <Footer />
      </div>
    </>
  );
}

export default TransferMethodPage;
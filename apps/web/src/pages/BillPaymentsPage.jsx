import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ConfirmationModal from '@/components/ConfirmationModal.jsx';
import PayeeCard from '@/components/PayeeCard.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Receipt, History } from 'lucide-react';
import { toast } from 'sonner';
import { usePayees } from '@/hooks/usePayees.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function BillPaymentsPage() {
  const navigate = useNavigate();
  const { payees, removePayee, toggleStatus } = usePayees();
  const { t } = useTranslation();
  
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: null, // 'remove' | 'stop' | 'reactivate'
    payeeId: null,
    payeeName: ''
  });

  const openModal = (type, payee) => {
    setModalState({
      isOpen: true,
      type,
      payeeId: payee.id,
      payeeName: payee.nickname || payee.billerName
    });
  };

  const handleConfirmAction = () => {
    const { type, payeeId, payeeName } = modalState;
    
    if (type === 'remove') {
      removePayee(payeeId);
      toast.success(`${payeeName} removed successfully`);
    } else if (type === 'stop') {
      toggleStatus(payeeId);
      toast.success(`Payments stopped for ${payeeName}`);
    } else if (type === 'reactivate') {
      toggleStatus(payeeId);
      toast.success(`Payments reactivated for ${payeeName}`);
    }
  };

  const getModalConfig = () => {
    const { type, payeeName } = modalState;
    switch (type) {
      case 'remove':
        return {
          title: t('billPayments.remove'),
          message: `Are you sure you want to remove ${payeeName}? You will need to add them again to make future payments.`,
          confirmText: t('common.remove'),
          variant: 'destructive'
        };
      case 'stop':
        return {
          title: t('billPayments.stop'),
          message: `Are you sure you want to stop payments for ${payeeName}? Scheduled payments will be cancelled.`,
          confirmText: t('billPayments.stop'),
          variant: 'destructive'
        };
      case 'reactivate':
        return {
          title: t('billPayments.resume'),
          message: `Are you sure you want to reactivate payments for ${payeeName}?`,
          confirmText: t('billPayments.resume'),
          variant: 'default'
        };
      default:
        return { title: '', message: '', confirmText: '' };
    }
  };

  const modalConfig = getModalConfig();

  return (
    <>
      <Helmet>
        <title>{t('billPayments.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                    {t('billPayments.title')}
                  </h1>
                  <p className="text-muted-foreground">{t('billPayments.subtitle')}</p>
                </div>
                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => navigate('/payments/history')}
                    className="transition-all duration-200 active:scale-[0.98]"
                  >
                    <History className="w-4 h-4 mr-2" />
                    {t('billPayments.history')}
                  </Button>
                  <Button 
                    onClick={() => navigate('/payments/add-payee')}
                    className="transition-all duration-200 active:scale-[0.98]"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {t('billPayments.addPayee')}
                  </Button>
                </div>
              </div>

              {payees.length === 0 ? (
                <Card className="border-dashed border-2 bg-muted/30">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Receipt className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{t('billPayments.noPayees')}</h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                      {t('billPayments.noPayeesDesc')}
                    </p>
                    <Button 
                      onClick={() => navigate('/payments/add-payee')}
                      variant="outline"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {t('billPayments.addFirstPayee')}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {payees.map((payee) => (
                    <PayeeCard 
                      key={payee.id}
                      payee={payee}
                      onEdit={(p) => navigate(`/payments/edit-payee/${p.id}`)}
                      onRemove={(p) => openModal('remove', p)}
                      onToggleStatus={(p, action) => openModal(action, p)}
                      onPay={(p) => navigate(`/payments/pay/${p.id}`)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>

      <ConfirmationModal
        open={modalState.isOpen}
        onOpenChange={(isOpen) => setModalState(prev => ({ ...prev, isOpen }))}
        title={modalConfig.title}
        message={modalConfig.message}
        confirmText={modalConfig.confirmText}
        variant={modalConfig.variant}
        onConfirm={handleConfirmAction}
      />
    </>
  );
}

export default BillPaymentsPage;
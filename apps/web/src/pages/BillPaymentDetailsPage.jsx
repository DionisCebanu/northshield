import { ROUTES } from '@/routes/paths.js';
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PaymentDetailsCard from '@/components/PaymentDetailsCard.jsx';
import ConfirmationModal from '@/components/ConfirmationModal.jsx';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Ban } from 'lucide-react';
import { toast } from 'sonner';
import { useBillPayments } from '@/hooks/useBillPayments.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function BillPaymentDetailsPage() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const { getPaymentById, cancelPayment } = useBillPayments();
  const { t } = useTranslation();
  
  const [payment, setPayment] = useState(null);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  useEffect(() => {
    const found = getPaymentById(paymentId);
    if (found) {
      setPayment(found);
    } else {
      toast.error('Payment not found');
      navigate(ROUTES.BILL_PAYMENT_HISTORY, { replace: true });
    }
  }, [paymentId, getPaymentById, navigate]);

  const handleCancelPayment = () => {
    cancelPayment(paymentId);
    toast.success('Payment cancelled successfully');
    setCancelModalOpen(false);
    setPayment(prev => ({ ...prev, status: 'Cancelled' }));
  };

  if (!payment) return <main className="flex-1 p-8 text-center" role="status">Loading… / Chargement…</main>;

  const isPending = payment.status === 'Pending';

  return (
    <>
      <Helmet>
        <title>{t('billPayments.paymentDetails')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <Button
                variant="ghost"
                onClick={() => navigate(ROUTES.BILL_PAYMENT_HISTORY)}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('billPayments.viewHistory')}
              </Button>

              <h1 className="text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                {t('billPayments.paymentDetails')}
              </h1>

              <PaymentDetailsCard payment={payment} />

              {isPending && (
                <div className="pt-4">
                  <Button 
                    variant="outline" 
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                    onClick={() => setCancelModalOpen(true)}
                  >
                    <Ban className="w-4 h-4 mr-2" />
                    {t('billPayments.cancelPayment')}
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </main>

      </div>

      <ConfirmationModal
        open={cancelModalOpen}
        onOpenChange={setCancelModalOpen}
        title={t('billPayments.cancelPayment')}
        message="Are you sure you want to cancel this payment? The funds will be returned to your account."
        confirmText={t('common.confirm')}
        variant="destructive"
        onConfirm={handleCancelPayment}
      />
    </>
  );
}

export default BillPaymentDetailsPage;
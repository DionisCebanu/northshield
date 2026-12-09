import { ROUTES } from '@/routes/paths.js';
import React, { useState, useEffect } from 'react';
import { useSafeBack } from '@/routes/useSafeBack.js';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import StatusBadge from '@/components/StatusBadge.jsx';
import MaskedCardDisplay from '@/components/MaskedCardDisplay.jsx';
import MaskedAccountDisplay from '@/components/MaskedAccountDisplay.jsx';
import ConfirmationModal from '@/components/ConfirmationModal.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Ban, Clock, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import { accounts } from '@/data/mockData.js';

function GlobalTransferDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goBack = useSafeBack(ROUTES.GLOBAL_TRANSFER_HISTORY);
  const { getTransferById, updateTransferStatus } = useGlobalTransfer();
  
  const [transfer, setTransfer] = useState(null);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  useEffect(() => {
    const found = getTransferById(id);
    if (found) {
      setTransfer(found);
    } else {
      toast.error('Transfer not found');
      navigate(ROUTES.GLOBAL_TRANSFER_HISTORY, { replace: true });
    }
  }, [id, getTransferById, navigate]);

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: currency || 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  const handleCancelTransfer = () => {
    updateTransferStatus(id, 'Cancelled');
    toast.success('Global transfer cancelled successfully');
    setCancelModalOpen(false);
    setTransfer(prev => ({ ...prev, status: 'Cancelled' }));
  };

  if (!transfer) return <main className="flex-1 p-8 text-center" role="status">Loading… / Chargement…</main>;

  const isPending = transfer.status === 'Pending';
  const sourceAccount = accounts.find(a => a.id === transfer.sourceAccountId);

  return (
    <>
      <Helmet>
        <title>Transfer Details - Global Transfer</title>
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
                onClick={() => goBack()}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>

              <h1 className="text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Transfer Details
              </h1>

              <Card className="shadow-lg">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <StatusBadge status={transfer.status} className="text-sm px-3 py-1" />
                    <div className="text-sm text-muted-foreground">{formatDate(transfer.dateCreated)}</div>
                  </div>

                  <div className="text-center py-8 bg-muted/30 rounded-2xl">
                    <div className="text-sm text-muted-foreground mb-2">Amount sent</div>
                    <div className="text-5xl font-bold mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(transfer.amount, 'CAD')}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-background rounded-full border border-border text-sm">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span>To {transfer.destinationCountry} ({transfer.currency})</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">Recipient</span>
                      <div className="text-right font-medium">
                        {transfer.recipientName}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">Destination</span>
                      <div className="text-right">
                        {transfer.transferMethod === 'visaDirect' ? (
                          <MaskedCardDisplay cardNumber={transfer.cardDetails?.cardNumber} />
                        ) : (
                          <MaskedAccountDisplay 
                            accountNumber={transfer.bankDetails?.accountNumber} 
                            bankName={transfer.bankDetails?.bankName} 
                          />
                        )}
                      </div>
                    </div>

                    <Separator />
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">From Account</span>
                      <div className="text-right font-medium">
                        {sourceAccount ? `${sourceAccount.accountType} (${sourceAccount.accountNumber})` : 'Unknown Account'}
                      </div>
                    </div>

                    <Separator />
                    
                    <div className="flex justify-between items-start">
                      <span className="text-muted-foreground">Reference ID</span>
                      <div className="text-right font-mono text-sm text-muted-foreground">
                        {transfer.id.toUpperCase()}
                      </div>
                    </div>

                    {transfer.message && (
                      <>
                        <Separator />
                        <div className="flex justify-between items-start">
                          <span className="text-muted-foreground">Message</span>
                          <div className="text-right font-medium max-w-[60%] text-balance">
                            "{transfer.message}"
                          </div>
                        </div>
                      </>
                    )}

                    <Separator />
                    
                    <div className="bg-blue-500/10 p-4 rounded-xl flex gap-3 items-start">
                      <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-blue-900 mb-1">Estimated Delivery</div>
                        <div className="text-sm text-blue-800">{transfer.estimatedDeliveryTime}</div>
                      </div>
                    </div>
                  </div>

                  {isPending && (
                    <div className="pt-6 border-t border-border">
                      <Button 
                        variant="outline" 
                        className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
                        onClick={() => setCancelModalOpen(true)}
                      >
                        <Ban className="w-4 h-4 mr-2" />
                        Cancel Transfer
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

      </div>

      <ConfirmationModal
        open={cancelModalOpen}
        onOpenChange={setCancelModalOpen}
        title="Cancel Global Transfer"
        message="Are you sure you want to cancel this international transfer? The funds will be returned to your account."
        confirmText="Cancel Transfer"
        variant="destructive"
        onConfirm={handleCancelTransfer}
      />
    </>
  );
}

export default GlobalTransferDetailsPage;
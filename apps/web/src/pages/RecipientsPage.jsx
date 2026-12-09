import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import RecipientListItem from '@/components/RecipientListItem.jsx';
import ConfirmationModal from '@/components/ConfirmationModal.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, Users } from 'lucide-react';
import { toast } from 'sonner';
import { useFastTransfer } from '@/contexts/FastTransferContext.jsx';

function RecipientsPage() {
  const navigate = useNavigate();
  const { recipients, removeRecipient } = useFastTransfer();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [recipientToRemove, setRecipientToRemove] = useState(null);

  const handleEdit = (recipient) => {
    navigate(`/fasttransfer/recipients/edit/${recipient.id}`);
  };

  const handleRemoveClick = (recipient) => {
    setRecipientToRemove(recipient);
    setModalOpen(true);
  };

  const confirmRemove = () => {
    if (recipientToRemove) {
      removeRecipient(recipientToRemove.id);
      toast.success(`${recipientToRemove.nickname || recipientToRemove.fullName} removed from recipients`);
      setModalOpen(false);
      setRecipientToRemove(null);
    }
  };

  return (
    <>
      <Helmet>
        <title>Recipients - NorthShield Bank</title>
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
              <Button
                variant="ghost"
                onClick={() => navigate('/fasttransfer')}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to FastTransfer
              </Button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                    Recipients
                  </h1>
                  <p className="text-muted-foreground">Manage your FastTransfer contacts</p>
                </div>
                <Button 
                  onClick={() => navigate('/fasttransfer/send')}
                  className="transition-all duration-200 active:scale-[0.98]"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Recipient
                </Button>
              </div>

              {recipients.length === 0 ? (
                <Card className="border-dashed border-2 bg-muted/30">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Users className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No recipients yet</h3>
                    <p className="text-muted-foreground max-w-sm mb-6">
                      Add contacts to easily send and request money without entering their details every time.
                    </p>
                    <Button 
                      onClick={() => navigate('/fasttransfer/send')}
                      variant="outline"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add your first recipient
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {recipients.map((recipient) => (
                    <RecipientListItem 
                      key={recipient.id} 
                      recipient={recipient} 
                      onEdit={handleEdit}
                      onRemove={handleRemoveClick}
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
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Remove Recipient"
        message={`Are you sure you want to remove ${recipientToRemove?.nickname || recipientToRemove?.fullName}? You will need to add them again to send money.`}
        confirmText="Remove"
        variant="destructive"
        onConfirm={confirmRemove}
      />
    </>
  );
}

export default RecipientsPage;
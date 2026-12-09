import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import RecipientForm from '@/components/RecipientForm.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useFastTransfer } from '@/contexts/FastTransferContext.jsx';

function EditRecipientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recipients, updateRecipient } = useFastTransfer();
  
  const [recipient, setRecipient] = useState(null);

  useEffect(() => {
    const found = recipients.find(r => r.id === id);
    if (found) {
      setRecipient(found);
    } else {
      toast.error('Recipient not found');
      navigate('/fasttransfer/recipients');
    }
  }, [id, recipients, navigate]);

  const handleSubmit = (data) => {
    updateRecipient(id, data);
    toast.success('Recipient updated successfully');
    navigate('/fasttransfer/recipients');
  };

  if (!recipient) return null;

  return (
    <>
      <Helmet>
        <title>Edit Recipient - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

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
                onClick={() => navigate('/fasttransfer/recipients')}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Recipients
              </Button>

              <div>
                <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Edit Recipient
                </h1>
                <p className="text-muted-foreground">Update contact details</p>
              </div>

              <Card className="shadow-md">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <RecipientForm 
                    initialData={recipient}
                    onSubmit={handleSubmit}
                    onCancel={() => navigate('/fasttransfer/recipients')}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default EditRecipientPage;
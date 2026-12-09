import { ROUTES } from '@/routes/paths.js';
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { usePayees } from '@/hooks/usePayees.js';

function EditPayeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPayee, updatePayee } = usePayees();
  
  const [payee, setPayee] = useState(null);
  const [formData, setFormData] = useState({
    nickname: '',
    accountNumber: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const existingPayee = getPayee(id);
    if (existingPayee) {
      setPayee(existingPayee);
      setFormData({
        nickname: existingPayee.nickname || '',
        accountNumber: existingPayee.accountNumber || '',
        notes: existingPayee.notes || ''
      });
    } else {
      // Handle case where payee is not found after initial render
      // We use a small timeout to avoid state updates during render
      const timer = setTimeout(() => {
        if (!getPayee(id)) {
          toast.error('Payee not found');
          navigate(ROUTES.BILL_PAYMENTS, { replace: true });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [id, getPayee, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = 'Account number is required';
    } else if (formData.accountNumber.length < 5) {
      newErrors.accountNumber = 'Account number must be at least 5 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    updatePayee(id, {
      nickname: formData.nickname.trim(),
      accountNumber: formData.accountNumber.trim(),
      notes: formData.notes.trim()
    });

    toast.success('Payee updated successfully');
    navigate(ROUTES.BILL_PAYMENTS);
  };

  if (!payee) return <main className="flex-1 p-8 text-center" role="status">Loading… / Chargement…</main>;

  return (
    <>
      <Helmet>
        <title>Edit Payee - NorthShield Bank</title>
        <meta name="description" content="Edit bill payee details" />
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
                onClick={() => navigate(ROUTES.BILL_PAYMENTS)}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Payments
              </Button>

              <div>
                <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Edit Payee
                </h1>
                <p className="text-muted-foreground">Update details for this biller</p>
              </div>

              <Card className="shadow-md">
                <CardHeader className="border-b border-border bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{payee.billerName}</CardTitle>
                      <div className="text-sm text-muted-foreground">{payee.category}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number <span className="text-destructive">*</span></Label>
                      <Input
                        id="accountNumber"
                        name="accountNumber"
                        value={formData.accountNumber}
                        onChange={handleInputChange}
                        className={errors.accountNumber ? 'border-destructive' : ''}
                      />
                      {errors.accountNumber && (
                        <p className="text-sm text-destructive">{errors.accountNumber}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nickname">Nickname (Optional)</Label>
                      <Input
                        id="nickname"
                        name="nickname"
                        value={formData.nickname}
                        onChange={handleInputChange}
                        placeholder={`e.g. Home ${payee.billerName}`}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (Optional)</Label>
                      <Input
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any additional details"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => navigate(ROUTES.BILL_PAYMENTS)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="flex-1">
                        Save Changes
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default EditPayeePage;
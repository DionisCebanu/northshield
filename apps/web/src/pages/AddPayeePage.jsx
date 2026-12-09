import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Search, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { usePayees } from '@/hooks/usePayees.js';
import { usePayeeSearch } from '@/hooks/usePayeeSearch.js';

function AddPayeePage() {
  const navigate = useNavigate();
  const { addPayee } = usePayees();
  const { searchQuery, setSearchQuery, filteredBillers } = usePayeeSearch();
  
  const [selectedBiller, setSelectedBiller] = useState(null);
  const [formData, setFormData] = useState({
    nickname: '',
    accountNumber: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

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

    addPayee({
      billerId: selectedBiller.id,
      billerName: selectedBiller.name,
      category: selectedBiller.category,
      nickname: formData.nickname.trim() || selectedBiller.name,
      accountNumber: formData.accountNumber.trim(),
      notes: formData.notes.trim()
    });

    toast.success('Payee added successfully');
    navigate('/payments');
  };

  return (
    <>
      <Helmet>
        <title>Add Payee - NorthShield Bank</title>
        <meta name="description" content="Add a new bill payee to your account" />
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
                onClick={() => navigate('/payments')}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Payments
              </Button>

              <div>
                <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Add Payee
                </h1>
                <p className="text-muted-foreground">Search for a company to add to your payees list</p>
              </div>

              {!selectedBiller ? (
                <Card className="shadow-md">
                  <CardContent className="p-6 space-y-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Search by company name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 py-6 text-lg"
                      />
                    </div>

                    {searchQuery.trim() && (
                      <div className="border rounded-lg overflow-hidden">
                        {filteredBillers.length > 0 ? (
                          <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
                            {filteredBillers.map(biller => (
                              <button
                                key={biller.id}
                                onClick={() => setSelectedBiller(biller)}
                                className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors"
                              >
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                  <Building2 className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <div className="font-medium">{biller.name}</div>
                                  <div className="text-sm text-muted-foreground">{biller.category}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="p-8 text-center text-muted-foreground">
                            No companies found matching "{searchQuery}"
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-md">
                  <CardHeader className="border-b border-border bg-muted/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{selectedBiller.name}</CardTitle>
                          <div className="text-sm text-muted-foreground">{selectedBiller.category}</div>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setSelectedBiller(null)}
                      >
                        Change
                      </Button>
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
                          placeholder="Enter your account number with this biller"
                          className={errors.accountNumber ? 'border-destructive' : ''}
                        />
                        {errors.accountNumber && (
                          <p className="text-sm text-destructive">{errors.accountNumber}</p>
                        )}
                        <p className="text-xs text-muted-foreground">You can find this on your bill statement.</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="nickname">Nickname (Optional)</Label>
                        <Input
                          id="nickname"
                          name="nickname"
                          value={formData.nickname}
                          onChange={handleInputChange}
                          placeholder={`e.g. Home ${selectedBiller.name}`}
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
                          onClick={() => navigate('/payments')}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                          Save Payee
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default AddPayeePage;
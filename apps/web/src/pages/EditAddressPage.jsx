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
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useCustomerProfile } from '@/contexts/CustomerProfileContext.jsx';

function EditAddressPage() {
  const navigate = useNavigate();
  const { profile, updateProfileField } = useCustomerProfile();
  
  const [address, setAddress] = useState(profile.address);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      setError('Address cannot be empty');
      return;
    }
    
    updateProfileField('address', address);
    toast.success('Address updated successfully');
    navigate('/profile');
  };

  return (
    <>
      <Helmet>
        <title>Edit Address - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Button
                variant="ghost"
                onClick={() => navigate('/profile')}
                className="mb-6 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Profile
              </Button>

              <h1 className="text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Edit Address
              </h1>

              <Card className="shadow-md">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle>Residential Address</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2 ft-form-field">
                      <Label htmlFor="address">Full Address</Label>
                      <Input 
                        id="address" 
                        value={address} 
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (error) setError('');
                        }} 
                        placeholder="123 Main St, City, Province A1B 2C3"
                        className={error ? 'border-destructive' : ''}
                      />
                      {error && <p className="text-sm text-destructive">{error}</p>}
                      <p className="text-sm text-muted-foreground mt-2">
                        This address is used for mailing important documents and verifying your identity.
                      </p>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button type="button" variant="outline" className="flex-1" onClick={() => navigate('/profile')}>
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

        <Footer />
      </div>
    </>
  );
}

export default EditAddressPage;
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CountryCard from '@/components/CountryCard.jsx';
import CountrySearchInput from '@/components/CountrySearchInput.jsx';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Globe } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import countriesData from '@/data/countries.json';

function CountrySelectionPage() {
  const navigate = useNavigate();
  const { setSelectedCountry } = useGlobalTransfer();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return countriesData;
    const query = searchQuery.toLowerCase();
    return countriesData.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.currency.toLowerCase().includes(query) ||
      c.code.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    navigate('/fasttransfer/global/method');
  };

  return (
    <>
      <Helmet>
        <title>Select Destination - Global Transfer</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/fasttransfer/global')}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                Where are you sending money?
              </h1>
              <p className="text-muted-foreground">Select the destination country</p>
            </div>

            <div className="space-y-6">
              <CountrySearchInput value={searchQuery} onChange={setSearchQuery} />

              {filteredCountries.length > 0 ? (
                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {filteredCountries.map(country => (
                    <CountryCard 
                      key={country.id} 
                      country={country} 
                      onClick={handleSelectCountry} 
                    />
                  ))}
                </motion.div>
              ) : (
                <div className="py-16 text-center bg-muted/30 rounded-2xl border border-dashed border-border">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No countries found</h3>
                  <p className="text-muted-foreground">We couldn't find any country matching "{searchQuery}"</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default CountrySelectionPage;
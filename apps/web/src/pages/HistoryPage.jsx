import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TransferCard from '@/components/TransferCard.jsx';
import HistoryFilter from '@/components/HistoryFilter.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, History } from 'lucide-react';
import { useFastTransfer } from '@/contexts/FastTransferContext.jsx';

function HistoryPage() {
  const navigate = useNavigate();
  const { getTransfers } = useFastTransfer();
  const allTransfers = getTransfers();
  
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTransfers = allTransfers.filter(t => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Sent') return t.type === 'Sent';
    if (activeFilter === 'Request') return t.type === 'Request' || t.type === 'Pending Request';
    if (activeFilter === 'Completed') return t.status === 'Completed';
    if (activeFilter === 'Pending') return t.status === 'Pending' || t.status === 'Pending Request';
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Transfer History - NorthShield Bank</title>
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

              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Transfer History
                </h1>
                <p className="text-muted-foreground">View all your past and pending transfers</p>
              </div>

              <HistoryFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

              <Card className="shadow-md">
                <CardContent className="p-0">
                  {filteredTransfers.length > 0 ? (
                    <div className="divide-y divide-border">
                      {filteredTransfers.map(transfer => (
                        <TransferCard 
                          key={transfer.id} 
                          transfer={transfer} 
                          onClick={() => navigate(`/fasttransfer/transfer/${transfer.id}`)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                        <History className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">No transfers found</h3>
                      <p className="text-muted-foreground max-w-sm mx-auto">
                        {activeFilter === 'All' 
                          ? "You haven't made any FastTransfers yet." 
                          : `No transfers match the "${activeFilter}" filter.`}
                      </p>
                    </div>
                  )}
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

export default HistoryPage;
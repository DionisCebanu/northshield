import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TransferSummaryCard from '@/components/TransferSummaryCard.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, History } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';

function GlobalTransferHistoryPage() {
  const navigate = useNavigate();
  const { getTransfersByFilter } = useGlobalTransfer();
  
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredTransfers = getTransfersByFilter(activeFilter);

  return (
    <>
      <Helmet>
        <title>Global Transfer History - NorthShield Bank</title>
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
                onClick={() => navigate('/fasttransfer/global')}
                className="mb-2 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Global Transfer
              </Button>

              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Global Transfer History
                </h1>
                <p className="text-muted-foreground">View your international transfers</p>
              </div>

              <div className="w-full overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0">
                <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full min-w-max">
                  <TabsList className="grid grid-cols-5 w-full">
                    <TabsTrigger value="All">All</TabsTrigger>
                    <TabsTrigger value="Bank Account">Bank</TabsTrigger>
                    <TabsTrigger value="VISA Direct">VISA</TabsTrigger>
                    <TabsTrigger value="Completed">Completed</TabsTrigger>
                    <TabsTrigger value="Pending">Pending</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <Card className="shadow-md">
                <CardContent className="p-0">
                  {filteredTransfers.length > 0 ? (
                    <div className="divide-y divide-border">
                      {filteredTransfers.map(transfer => (
                        <TransferSummaryCard 
                          key={transfer.id} 
                          transfer={transfer} 
                          onClick={() => navigate(`/fasttransfer/global/transfer/${transfer.id}`)}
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
                          ? "You haven't made any global transfers yet." 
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

export default GlobalTransferHistoryPage;
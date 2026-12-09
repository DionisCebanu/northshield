import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TransferSummaryCard from '@/components/TransferSummaryCard.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, ArrowRight, Building2, CreditCard, History } from 'lucide-react';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

function GlobalTransferPage() {
  const navigate = useNavigate();
  const { getGlobalTransfers, clearGlobalTransferState } = useGlobalTransfer();
  const { t } = useTranslation();
  
  const recentTransfers = getGlobalTransfers().slice(0, 5);

  const handleNewTransfer = () => {
    clearGlobalTransferState();
    navigate('/fasttransfer/global/new');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <>
      <Helmet>
        <title>{t('globalTransfer.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                      {t('globalTransfer.title')}
                    </h1>
                    <p className="text-muted-foreground">{t('globalTransfer.subtitle')}</p>
                  </div>
                </div>
                <Button 
                  onClick={handleNewTransfer}
                  className="transition-all duration-200 active:scale-[0.98]"
                >
                  {t('globalTransfer.newTransfer')}
                </Button>
              </motion.div>

              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                    <Building2 className="w-32 h-32" />
                  </div>
                  <CardContent className="p-6 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{t('globalTransfer.toBank')}</h3>
                    <p className="text-slate-300 text-sm mb-6 max-w-[80%]">
                      {t('globalTransfer.toBankDesc')}
                    </p>
                    <Button 
                      variant="secondary" 
                      className="w-full sm:w-auto bg-white text-slate-900 hover:bg-slate-100"
                      onClick={handleNewTransfer}
                    >
                      {t('globalTransfer.sendToBank')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-700 to-blue-900 text-white shadow-lg overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                    <CreditCard className="w-32 h-32" />
                  </div>
                  <CardContent className="p-6 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4">
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{t('globalTransfer.visaDirect')}</h3>
                    <p className="text-blue-100 text-sm mb-6 max-w-[80%]">
                      {t('globalTransfer.visaDirectDesc')}
                    </p>
                    <Button 
                      variant="secondary" 
                      className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50"
                      onClick={handleNewTransfer}
                    >
                      {t('globalTransfer.sendToCard')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">{t('globalTransfer.recentTransfers')}</h2>
                  <Button variant="ghost" size="sm" onClick={() => navigate('/fasttransfer/global/history')}>
                    {t('globalTransfer.viewHistory')}
                  </Button>
                </div>
                
                <Card className="shadow-md">
                  <CardContent className="p-0">
                    {recentTransfers.length > 0 ? (
                      <div className="divide-y divide-border">
                        {recentTransfers.map(transfer => (
                          <TransferSummaryCard 
                            key={transfer.id} 
                            transfer={transfer} 
                            onClick={() => navigate(`/fasttransfer/global/transfer/${transfer.id}`)}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                          <History className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium mb-1">{t('globalTransfer.noTransfers')}</h3>
                        <p className="text-muted-foreground mb-6">{t('globalTransfer.noTransfersDesc')}</p>
                        <Button onClick={handleNewTransfer} variant="outline">
                          {t('globalTransfer.startTransfer')}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default GlobalTransferPage;
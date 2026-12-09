import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TransferCard from '@/components/TransferCard.jsx';
import TransferSummaryCard from '@/components/TransferSummaryCard.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Send, Download, Users, History, Zap, Globe, ArrowRight } from 'lucide-react';
import { useFastTransfer } from '@/contexts/FastTransferContext.jsx';
import { useGlobalTransfer } from '@/contexts/GlobalTransferContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

function FastTransferPage() {
  const navigate = useNavigate();
  const { getRecentTransfers, getMonthlyStats } = useFastTransfer();
  const { getGlobalTransfers } = useGlobalTransfer();
  const { t } = useTranslation();
  
  const recentTransfers = getRecentTransfers(5);
  const stats = getMonthlyStats();
  const recentGlobalTransfers = getGlobalTransfers().slice(0, 3);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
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
        <title>{t('fastTransfer.title')} - NorthShield Bank</title>
        <meta name="description" content="Send and request money instantly with FastTransfer" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                    {t('fastTransfer.title')}
                  </h1>
                  <p className="text-muted-foreground">{t('fastTransfer.subtitle')}</p>
                </div>
              </motion.div>

              {/* Summary Section */}
              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-sm text-blue-100 mb-1">{t('fastTransfer.sentMonth')}</div>
                    <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(stats.totalSent)}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-sm text-teal-100 mb-1">{t('fastTransfer.receivedMonth')}</div>
                    <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(stats.totalReceived)}
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-md border-amber-200 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-900">
                  <CardContent className="p-6">
                    <div className="text-sm text-amber-800 dark:text-amber-400 mb-1">{t('fastTransfer.pendingTransfers')}</div>
                    <div className="text-3xl font-bold text-amber-900 dark:text-amber-300" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {stats.pendingCount}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                  onClick={() => navigate('/fasttransfer/send')}
                >
                  <Send className="w-6 h-6" />
                  <span>{t('fastTransfer.sendMoney')}</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                  onClick={() => navigate('/fasttransfer/request')}
                >
                  <Download className="w-6 h-6" />
                  <span>{t('fastTransfer.requestMoney')}</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                  onClick={() => navigate('/fasttransfer/recipients')}
                >
                  <Users className="w-6 h-6" />
                  <span>{t('fastTransfer.recipients')}</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                  onClick={() => navigate('/fasttransfer/history')}
                >
                  <History className="w-6 h-6" />
                  <span>{t('fastTransfer.history')}</span>
                </Button>
              </motion.div>

              {/* Global Transfer Section */}
              <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg overflow-hidden relative">
                  <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-500/20 to-transparent pointer-events-none"></div>
                  <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                        <Globe className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{t('fastTransfer.globalTitle')}</h2>
                        <p className="text-slate-300 max-w-md">
                          {t('fastTransfer.globalDesc')}
                        </p>
                      </div>
                    </div>
                    <Button 
                      className="bg-white text-slate-900 hover:bg-slate-100 whitespace-nowrap flex-shrink-0"
                      onClick={() => navigate('/fasttransfer/global')}
                    >
                      {t('fastTransfer.sendGlobally')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Local Activity */}
                <motion.div variants={itemVariants}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">{t('fastTransfer.recentLocal')}</h2>
                    <Button variant="ghost" size="sm" onClick={() => navigate('/fasttransfer/history')}>
                      {t('fastTransfer.viewAll')}
                    </Button>
                  </div>
                  
                  <Card className="shadow-md">
                    <CardContent className="p-0">
                      {recentTransfers.length > 0 ? (
                        <div className="divide-y divide-border">
                          {recentTransfers.map(transfer => (
                            <TransferCard 
                              key={transfer.id} 
                              transfer={transfer} 
                              onClick={() => navigate(`/fasttransfer/transfer/${transfer.id}`)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="py-8 text-center">
                          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                            <History className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground text-sm">{t('fastTransfer.noLocal')}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Recent Global Activity */}
                <motion.div variants={itemVariants}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">{t('fastTransfer.recentGlobal')}</h2>
                    <Button variant="ghost" size="sm" onClick={() => navigate('/fasttransfer/global/history')}>
                      {t('fastTransfer.viewAll')}
                    </Button>
                  </div>
                  
                  <Card className="shadow-md">
                    <CardContent className="p-0">
                      {recentGlobalTransfers.length > 0 ? (
                        <div className="divide-y divide-border">
                          {recentGlobalTransfers.map(transfer => (
                            <TransferSummaryCard 
                              key={transfer.id} 
                              transfer={transfer} 
                              onClick={() => navigate(`/fasttransfer/global/transfer/${transfer.id}`)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="py-8 text-center">
                          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                            <Globe className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground text-sm">{t('fastTransfer.noGlobal')}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default FastTransferPage;
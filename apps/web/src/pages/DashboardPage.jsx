import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import AccountCard from '@/components/AccountCard.jsx';
import CardDisplay from '@/components/CardDisplay.jsx';
import TransactionItem from '@/components/TransactionItem.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Send, Receipt, ArrowDownToLine, ArrowRightLeft, ChevronRight } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useTransfers } from '@/hooks/useTransfers.js';
import { debitCards, creditCards } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function DashboardPage() {
  const navigate = useNavigate();
  const { accounts } = useAccounts();
  const { getTransactions } = useTransfers();
  const { t } = useTranslation();

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.currentBalance, 0);
  const recentTransactions = getTransactions().slice(0, 5);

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
        <title>{t('nav.dashboard')} - NorthShield Bank</title>
        <meta name="description" content="NorthShield Bank Dashboard" />
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Welcome & Total Balance */}
              <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                    {t('dashboard.welcome')}, Dionis
                  </h1>
                  <p className="text-muted-foreground">{t('dashboard.totalBalance')}</p>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {formatCurrency(totalBalance)}
                </div>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants}>
                <h2 className="text-xl font-semibold mb-4">{t('dashboard.quickActions')}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                    onClick={() => navigate(ROUTES.FAST_TRANSFER)}
                  >
                    <Send className="w-6 h-6" />
                    <span>{t('dashboard.sendMoney')}</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                    onClick={() => navigate(ROUTES.BILL_PAYMENTS)}
                  >
                    <Receipt className="w-6 h-6" />
                    <span>{t('dashboard.payBills')}</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                    onClick={() => navigate(ROUTES.DEPOSIT)}
                  >
                    <ArrowDownToLine className="w-6 h-6" />
                    <span>{t('dashboard.deposit')}</span>
                    
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 hover:border-primary hover:text-primary transition-all duration-200"
                    onClick={() => navigate(ROUTES.TRANSFER)}
                  >
                    <ArrowRightLeft className="w-6 h-6" />
                    <span>{t('dashboard.transfer')}</span>
                  </Button>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Accounts & Cards Column */}
                <div className="lg:col-span-2 space-y-8">
                  
                  {/* Transfer Promo Card */}
                  <motion.div variants={itemVariants}>
                    <Card className="bg-primary/5 border-primary/20 shadow-sm">
                      <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <ArrowRightLeft className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{t('dashboard.transferPromoTitle')}</h3>
                            <p className="text-sm text-muted-foreground">{t('dashboard.transferPromoDesc')}</p>
                          </div>
                        </div>
                        <Button onClick={() => navigate(ROUTES.TRANSFER)} className="w-full sm:w-auto flex-shrink-0">
                          {t('dashboard.transfer')}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <h2 className="text-xl font-semibold mb-4">{t('dashboard.accounts')}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {accounts.map(account => (
                        <AccountCard 
                          key={account.id} 
                          account={account} 
                          onClick={() => navigate(generatePath(ROUTES.ACCOUNT_DETAILS, { id: account.id }))}
                        />
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <h2 className="text-xl font-semibold mb-4">Your Cards</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {debitCards.map(card => (
                        <CardDisplay 
                          key={card.id} 
                          card={card} 
                          onClick={() => navigate(generatePath(ROUTES.DEBIT_CARD_DETAILS, { id: card.id }))}
                        />
                      ))}
                      {creditCards.map(card => (
                        <CardDisplay 
                          key={card.id} 
                          card={card} 
                          onClick={() => navigate(generatePath(ROUTES.CREDIT_CARD_DETAILS, { id: card.id }))}
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Recent Activity Column */}
                <div className="lg:col-span-1">
                  <motion.div variants={itemVariants} className="sticky top-24">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">{t('dashboard.recentActivity')}</h2>
                      <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate(ROUTES.TRANSACTIONS)}>
                        {t('dashboard.viewAll')} <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                    <Card className="shadow-md">
                      <CardContent className="p-0">
                        <div className="divide-y divide-border">
                          {recentTransactions.map(tx => (
                            <TransactionItem 
                              key={tx.id} 
                              transaction={tx} 
                              onClick={() => navigate(generatePath(ROUTES.TRANSACTION_DETAILS, { id: tx.id }))}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>

            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default DashboardPage;
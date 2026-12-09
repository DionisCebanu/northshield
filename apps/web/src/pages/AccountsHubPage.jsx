import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';

import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import AccountCard from '@/components/AccountCard.jsx';
import DepositModal from '@/components/DepositModal.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, CreditCard, Home, TrendingUp, ArrowRight, ArrowDownToLine } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { creditProducts } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function AccountsHubPage() {
  const navigate = useNavigate();
  const { accounts } = useAccounts();
  const { t } = useTranslation();
  
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [selectedAccountForDeposit, setSelectedAccountForDeposit] = useState(null);

  const chequingAccounts = accounts.filter(a => a.accountType.toLowerCase().includes('chequing'));
  const savingsAccounts = accounts.filter(a => a.accountType.toLowerCase().includes('savings'));
  const locProducts = creditProducts.filter(p => p.productType === 'Line of Credit');
  const mortgageProducts = creditProducts.filter(p => p.productType === 'Mortgage');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const handleDepositClick = (account) => {
    setSelectedAccountForDeposit(account);
    setDepositModalOpen(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <>
      <Helmet>
        <title>{t('accountsHub.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-10"
            >
              <motion.div variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  {t('accountsHub.title')}
                </h1>
                <p className="text-muted-foreground">{t('accountsHub.subtitle')}</p>
              </motion.div>

              {/* Chequing Accounts */}
              {chequingAccounts.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                    <Wallet className="w-6 h-6 text-primary" />
                    {t('accountsHub.chequing')}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {chequingAccounts.map(account => (
                      <div key={account.id} className="relative group">
                        <AccountCard 
                          account={account} 
                          onClick={() => navigate(generatePath(ROUTES.ACCOUNT_DETAILS, { id: account.id }))}
                        />
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDepositClick(account);
                          }}
                        >
                          <ArrowDownToLine className="w-4 h-4 mr-1" />
                          {t('accountsHub.deposit')}
                        </Button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Savings Accounts */}
              {savingsAccounts.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                    <Wallet className="w-6 h-6 text-teal-600" />
                    {t('accountsHub.savings')}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savingsAccounts.map(account => (
                      <AccountCard 
                        key={account.id} 
                        account={account} 
                        onClick={() => navigate(generatePath(ROUTES.ACCOUNT_DETAILS, { id: account.id }))}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Line of Credit */}
              {locProducts.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-purple-600" />
                    {t('accountsHub.lineOfCredit')}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {locProducts.map(loc => (
                      <Card key={loc.id} className="shadow-md hover:shadow-lg transition-all duration-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{loc.productType}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">{t('accountsHub.outstandingBalance')}</div>
                              <div className="text-2xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(loc.usedAmount)}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-muted-foreground block">{t('accountsHub.availableCredit')}</span>
                                <span className="font-medium">{formatCurrency(loc.availableCredit)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground block">{t('accountsHub.interestRate')}</span>
                                <span className="font-medium">{loc.interestRate}%</span>
                              </div>
                            </div>
                            <div className="flex gap-2 pt-2">
                              <Button variant="outline" className="flex-1" onClick={() => navigate(generatePath(ROUTES.LINE_OF_CREDIT_DETAILS, { id: loc.id }))}>
                                {t('accounts.viewDetails')}
                              </Button>
                              <Button className="flex-1" onClick={() => navigate(ROUTES.LINE_OF_CREDIT_PAYMENT)}>
                                {t('accountsHub.pay')}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Mortgages */}
              {mortgageProducts.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                    <Home className="w-6 h-6 text-amber-600" />
                    {t('accountsHub.mortgages')}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mortgageProducts.map(mortgage => (
                      <Card key={mortgage.id} className="shadow-md hover:shadow-lg transition-all duration-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{mortgage.productType}</CardTitle>
                          <div className="text-sm text-muted-foreground truncate">{mortgage.propertyInfo.address}</div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">{t('accountsHub.outstandingBalance')}</div>
                              <div className="text-2xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(mortgage.balance)}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-muted-foreground block">{t('accountsHub.interestRate')}</span>
                                <span className="font-medium">{mortgage.interestRate}%</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground block">{t('accountsHub.nextPayment')}</span>
                                <span className="font-medium">{formatCurrency(mortgage.paymentAmount)}</span>
                              </div>
                            </div>
                            <div className="flex gap-2 pt-2">
                              <Button variant="outline" className="flex-1" onClick={() => navigate(generatePath(ROUTES.MORTGAGE_DETAILS, { id: mortgage.id }))}>
                                {t('accounts.viewDetails')}
                              </Button>
                              <Button className="flex-1" onClick={() => navigate(ROUTES.MORTGAGE_PAYMENT)}>
                                {t('accountsHub.pay')}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Investing */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  {t('accountsHub.investing')}
                </h2>
                <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg overflow-hidden relative">
                  <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-green-500/20 to-transparent pointer-events-none"></div>
                  <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{t('accountsHub.investing')}</h3>
                      <p className="text-slate-300 max-w-md">
                        {t('accountsHub.investingDesc')}
                      </p>
                    </div>
                    <Button 
                      className="bg-white text-slate-900 hover:bg-slate-100 whitespace-nowrap flex-shrink-0"
                      onClick={() => navigate(ROUTES.INVESTING_PRODUCTS)}
                    >
                      {t('accountsHub.viewInvesting')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </main>

      </div>

      <DepositModal 
        isOpen={depositModalOpen} 
        onClose={setDepositModalOpen} 
        account={selectedAccountForDeposit} 
      />
    </>
  );
}

export default AccountsHubPage;

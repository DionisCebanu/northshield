import { DEFAULT_FILTERS, filterTransactions } from '@/lib/filterTransactions.js';
import { useLocalStorage } from '@/hooks/useLocalStorage.js';
import { ROUTES } from '@/routes/paths.js';

import React, { useState, useMemo } from 'react';
import { useSafeBack } from '@/routes/useSafeBack.js';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TransactionItem from '@/components/TransactionItem.jsx';
import TransactionDetailsModal from '@/components/TransactionDetailsModal.jsx';
import DirectDepositCard from '@/components/DirectDepositCard.jsx';
import DepositModal from '@/components/DepositModal.jsx';
import AccountActivityChart from '@/components/AccountActivityChart.jsx';
import TransactionFilter from '@/components/TransactionFilter.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Wallet, ArrowDownToLine } from 'lucide-react';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useTransfers } from '@/hooks/useTransfers.js';
import { useTranslation } from '@/hooks/useTranslation.js';

function AccountDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const goBack = useSafeBack(ROUTES.ACCOUNTS_HUB);
  const { accounts } = useAccounts();
  const { getTransactions } = useTransfers();
  const { t } = useTranslation();
  
  // All useState declarations at the top, before any conditional logic
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [savedFilters, setSavedFilters] = useLocalStorage('northshield_tx_filters', DEFAULT_FILTERS);

  const allTransactions = getTransactions();
  const accountTransactions = useMemo(() => allTransactions.filter(t => t.accountId === id), [allTransactions, id]);
  const filteredTransactions = useMemo(() => filterTransactions(accountTransactions, savedFilters), [accountTransactions, savedFilters]);
  const account = accounts.find(acc => acc.id === id);

  if (!account) {
    return (
      <>
        <Helmet>
          <title>{t('accounts.notFound')} - NorthShield Bank</title>
        </Helmet>
        <div className="flex-1 flex flex-col bg-background">

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">{t('accounts.notFound')}</h1>
              <Button onClick={() => navigate(ROUTES.DASHBOARD)}>{t('accounts.returnToDashboard')}</Button>
            </div>
          </main>

        </div>
      </>
    );
  }


  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>{`${account.accountType} ${account.accountNumber} - NorthShield Bank`}</title>
        <meta name="description" content={`View transactions and manage your ${account.accountType} account`} />
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Button
                variant="ghost"
                onClick={() => goBack()}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>

              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{account.accountType}</CardTitle>
                        <div className="text-sm text-muted-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {account.accountNumber}
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsDepositModalOpen(true)}
                      className="hidden sm:flex"
                    >
                      <ArrowDownToLine className="w-4 h-4 mr-2" />
                      {t('accountDetails.deposit')}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('accounts.availableBalance')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(account.availableBalance)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('accounts.currentBalance')}</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(account.currentBalance)}
                      </div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsDepositModalOpen(true)}
                    className="w-full sm:hidden"
                  >
                    <ArrowDownToLine className="w-4 h-4 mr-2" />
                    {t('accountDetails.deposit')}
                  </Button>
                </CardContent>
              </Card>

              <DirectDepositCard account={account} />

              <AccountActivityChart transactions={accountTransactions} />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">{t('accountDetails.transactions')}</h2>
                </div>
                
                <TransactionFilter 
                  savedFilters={savedFilters}
                  setSavedFilters={setSavedFilters} 
                />

                <div className="mb-4 text-sm text-muted-foreground">
                  {t('filters.showingXofY')
                    .replace('{filtered}', filteredTransactions.length)
                    .replace('{total}', accountTransactions.length)}
                </div>

                <Card className="shadow-lg">
                  <CardContent className="p-0">
                    {filteredTransactions.length > 0 ? (
                      <div className="divide-y divide-border">
                        {filteredTransactions.map((transaction) => (
                          <div key={transaction.id} className="px-4">
                            <TransactionItem
                              transaction={transaction}
                              onClick={() => handleTransactionClick(transaction)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <p className="text-muted-foreground">{t('filters.noTransactionsFound')}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </main>

      </div>

      <TransactionDetailsModal
        transaction={selectedTransaction}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />

      <DepositModal 
        isOpen={isDepositModalOpen} 
        onClose={setIsDepositModalOpen} 
        account={account} 
      />
    </>
  );
}

export default AccountDetailsPage;

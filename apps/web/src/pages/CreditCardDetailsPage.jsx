
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CardDisplay from '@/components/CardDisplay.jsx';
import TransactionItem from '@/components/TransactionItem.jsx';
import TransactionDetailsModal from '@/components/TransactionDetailsModal.jsx';
import CardStatusBadge from '@/components/CardStatusBadge.jsx';
import CardLockButton from '@/components/CardLockButton.jsx';
import TransactionFilter from '@/components/TransactionFilter.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, CreditCard as CreditCardIcon } from 'lucide-react';
import { creditCards, transactions } from '@/data/mockData.js';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useCardStatus } from '@/hooks/useCardStatus.js';

function CreditCardDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getCardStatus } = useCardStatus();
  
  // All useState declarations at the top, before any conditional logic
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [currentStatus, setCurrentStatus] = useState('Active');

  const card = creditCards.find(c => c.id === id);

  // Initialize currentStatus after card is found
  if (card && currentStatus === 'Active' && card.status !== 'Active') {
    setCurrentStatus(getCardStatus(card.id, card.status));
  }

  if (!card) {
    return (
      <>
        <Helmet>
          <title>{t('cards.notFound')} - NorthShield Bank</title>
        </Helmet>
        <div className="min-h-screen flex flex-col bg-background">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">{t('cards.notFound')}</h1>
              <Button onClick={() => navigate('/')}>{t('accounts.returnToDashboard')}</Button>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  const cardTransactions = transactions.filter(t => t.cardId === id);

  // Initialize filteredTransactions if empty
  if (filteredTransactions.length === 0 && cardTransactions.length > 0) {
    setFilteredTransactions(cardTransactions);
  }
  
  const utilizationPercent = (card.currentBalance / card.creditLimit) * 100;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const handleTransactionClick = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>{`${card.cardType} ••${card.lastFourDigits} - NorthShield Bank`}</title>
        <meta name="description" content={`Manage your ${card.cardType} credit card and view transactions`} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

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
                onClick={() => navigate(-1)}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                        {t('cards.creditTitle')}
                      </h1>
                      <CardStatusBadge status={currentStatus} />
                    </div>
                  </div>
                  <div className={`max-w-md transition-all duration-300 ${currentStatus === 'Locked' ? 'opacity-80 grayscale-[0.5]' : ''}`}>
                    <CardDisplay card={{...card, status: currentStatus}} type="credit" />
                  </div>
                </div>
                <Button 
                  size="lg" 
                  className="w-full md:w-auto"
                  onClick={() => navigate(`/cards/credit/${card.id}/pay`)}
                >
                  <CreditCardIcon className="w-5 h-5 mr-2" />
                  {t('cards.payCard')}
                </Button>
              </div>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t('cards.creditInfo')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.availableCredit')}</div>
                      <div className="text-2xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(card.availableCredit)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.currentBalance')}</div>
                      <div className="text-2xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(card.currentBalance)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">{t('cards.creditUtilization')}</span>
                      <span className="font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {utilizationPercent.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={utilizationPercent} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.minimumPayment')}</div>
                      <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(card.minimumPayment)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.paymentDue')}</div>
                      <div className="font-semibold">{formatDate(card.dueDate)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="text-2xl font-semibold mb-4">{t('cards.recentTransactions')}</h2>
                
                <TransactionFilter 
                  transactions={cardTransactions} 
                  onFilter={setFilteredTransactions} 
                />

                <div className="mb-4 text-sm text-muted-foreground">
                  {t('filters.showingXofY')
                    .replace('{filtered}', filteredTransactions.length)
                    .replace('{total}', cardTransactions.length)}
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

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t('cards.cardActions')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardLockButton 
                    cardId={card.id} 
                    initialStatus={card.status} 
                    onStatusChange={setCurrentStatus} 
                  />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>

      <TransactionDetailsModal
        transaction={selectedTransaction}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}

export default CreditCardDetailsPage;

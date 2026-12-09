import { generatePath, useParams, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';

import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import CardDisplay from '@/components/CardDisplay.jsx';
import AccountCard from '@/components/AccountCard.jsx';
import CardStatusBadge from '@/components/CardStatusBadge.jsx';
import CardLockButton from '@/components/CardLockButton.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { debitCards } from '@/data/mockData.js';
import { useAccounts } from '@/hooks/useAccounts.js';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useCardStatus } from '@/hooks/useCardStatus.js';

function DebitCardDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getCardStatus } = useCardStatus();
  
  const card = debitCards.find(c => c.id === id);
  const currentStatus = card ? getCardStatus(card.id, card.status) : 'Active';
  const { accounts } = useAccounts();

  if (!card) {
    return (
      <>
        <Helmet>
          <title>{t('cards.notFound')} - NorthShield Bank</title>
        </Helmet>
        <div className="flex-1 flex flex-col bg-background">

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">{t('cards.notFound')}</h1>
              <Button onClick={() => navigate(ROUTES.DASHBOARD)}>{t('accounts.returnToDashboard')}</Button>
            </div>
          </main>

        </div>
      </>
    );
  }

  const linkedAccount = accounts.find(acc => acc.id === card.linkedAccountId);

  return (
    <>
      <Helmet>
        <title>{`${card.cardType} ••${card.lastFourDigits} - NorthShield Bank`}</title>
        <meta name="description" content={`Manage your ${card.cardType} debit card and view linked accounts`} />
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
                onClick={() => navigate(ROUTES.DASHBOARD)}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('accounts.returnToDashboard')}
              </Button>

              <div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <h1 className="text-3xl md:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
                      {t('cards.debitTitle')}
                    </h1>
                    <CardStatusBadge status={currentStatus} />
                  </div>
                </div>

                <div className={`max-w-md transition-all duration-300 ${currentStatus === 'Locked' ? 'opacity-80 grayscale-[0.5]' : ''}`}>
                  <CardDisplay card={{...card, status: currentStatus}} type="debit" />
                </div>
              </div>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t('cards.creditInfo')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.cardType')}</div>
                      <div className="font-medium">{card.cardType}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.cardNumber')}</div>
                      <div className="font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        •••• •••• •••• {card.lastFourDigits}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.expiryDate')}</div>
                      <div className="font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>{card.expiryDate}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{t('cards.cardholder')}</div>
                      <div className="font-medium">{card.cardholderName}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {linkedAccount && (
                <div>
                  <h2 className="text-2xl font-semibold mb-4">{t('cards.linkedAccount')}</h2>
                  <div className="max-w-md">
                    <AccountCard
                      account={linkedAccount}
                      onClick={() => navigate(generatePath(ROUTES.ACCOUNT_DETAILS, { id: linkedAccount.id }))}
                    />
                  </div>
                </div>
              )}

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t('cards.cardActions')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardLockButton 
                    cardId={card.id} 
                    initialStatus={card.status} 
                  />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default DebitCardDetailsPage;

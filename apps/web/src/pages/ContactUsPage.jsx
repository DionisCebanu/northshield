import { ROUTES } from '@/routes/paths.js';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Phone, CreditCard, Building2, TrendingUp, Home, ShieldAlert } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function ContactUsPage() {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const [expanded, setExpanded] = useState(null);

  const supportCategories = [
    {
      id: 'accounts',
      title: t('contactUs.accounts'),
      description: t('contactUs.accountsDesc'),
      phone: '1-800-555-0101',
      hours: '24/7 Support',
      icon: Building2,
      color: 'text-blue-600',
      bg: 'bg-blue-500/10'
    },
    {
      id: 'credit',
      title: t('contactUs.credit'),
      description: t('contactUs.creditDesc'),
      phone: '1-800-555-0102',
      hours: '24/7 Support',
      icon: CreditCard,
      color: 'text-purple-600',
      bg: 'bg-purple-500/10'
    },
    {
      id: 'debit',
      title: t('contactUs.debit'),
      description: t('contactUs.debitDesc'),
      phone: '1-800-555-0103',
      hours: '24/7 Support',
      icon: CreditCard,
      color: 'text-teal-600',
      bg: 'bg-teal-500/10'
    },
    {
      id: 'investing',
      title: t('contactUs.investing'),
      description: t('contactUs.investingDesc'),
      phone: '1-800-555-0104',
      hours: 'Mon-Fri, 8am - 8pm EST',
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-500/10'
    },
    {
      id: 'mortgages',
      title: t('contactUs.mortgages'),
      description: t('contactUs.mortgagesDesc'),
      phone: '1-800-555-0105',
      hours: 'Mon-Sat, 8am - 6pm EST',
      icon: Home,
      color: 'text-amber-600',
      bg: 'bg-amber-500/10'
    },
    {
      id: 'fraud',
      title: t('contactUs.fraud'),
      description: t('contactUs.fraudDesc'),
      phone: '1-800-555-0911',
      hours: '24/7 Priority Support',
      icon: ShieldAlert,
      color: 'text-destructive',
      bg: 'bg-destructive/10'
    }
  ];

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
        <title>{t('contactUs.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate(ROUTES.PROFILE)}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('contactUs.backToProfile')}
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                {t('contactUs.title')}
              </h1>
              <p className="text-muted-foreground">{t('contactUs.subtitle')}</p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {supportCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <motion.div key={category.id} variants={itemVariants}>
                    <Card className="h-full flex flex-col shadow-sm hover:shadow-md transition-shadow duration-200">
                      <CardContent className="p-6 flex-1 flex flex-col">
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${category.bg}`}>
                            <Icon className={`w-6 h-6 ${category.color}`} />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{category.title}</h3>
                            <p className="text-sm text-muted-foreground">{category.description}</p>
                          </div>
                        </div>
                        
                        <div className="mt-auto pt-4 border-t border-border">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <div className="font-semibold text-lg" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {category.phone}
                              </div>
                              <div className="text-xs text-muted-foreground">{category.hours}</div>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button type="button" variant="outline" className="flex-1" aria-expanded={expanded === category.id} onClick={() => setExpanded(old => old === category.id ? null : category.id)}>
                              {t('contactUs.viewDetails')}
                            </Button>
                            <Button type="button" disabled title={language === 'fr' ? 'Numéro de démonstration' : 'Demo number only'} className="flex-1">
                              <Phone className="w-4 h-4 mr-2" />
                              {t('contactUs.callNow')}
                            </Button>
                          </div>
                          {expanded === category.id && <p className="mt-3 text-sm text-muted-foreground">{language === 'fr' ? 'Coordonnées fictives pour la démonstration. Aucun service téléphonique réel.' : 'Illustrative contact information for this demo. No live phone service.'}</p>}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default ContactUsPage;
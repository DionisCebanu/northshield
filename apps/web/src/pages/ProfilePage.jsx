import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { User, MapPin, Phone, Mail, Settings, HelpCircle, ChevronRight, ShieldCheck } from 'lucide-react';
import { useCustomerProfile } from '@/contexts/CustomerProfileContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

function ProfilePage() {
  const navigate = useNavigate();
  const { profile } = useCustomerProfile();
  const { t } = useTranslation();

  const maskMemberId = (id) => {
    if (!id) return '';
    return `•••• ${id.slice(-4)}`;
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
        <title>{t('profile.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  {t('profile.title')}
                </h1>
                <p className="text-muted-foreground">{t('profile.subtitle')}</p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="shadow-md overflow-hidden">
                  <div className="bg-primary/5 p-6 flex items-center gap-4 border-b border-border">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                      {profile.fullName.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">{profile.fullName}</h2>
                      <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <ShieldCheck className="w-4 h-4" />
                        {t('profile.memberId')}: <span className="font-mono">{maskMemberId(profile.memberId)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      <div 
                        className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => navigate('/profile/edit-address')}
                      >
                        <div className="flex items-start gap-4">
                          <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="font-medium mb-1">{t('profile.residentialAddress')}</div>
                            <div className="text-sm text-muted-foreground">{profile.address}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div 
                        className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => navigate('/profile/edit-phone')}
                      >
                        <div className="flex items-start gap-4">
                          <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="font-medium mb-1">{t('profile.phoneNumber')}</div>
                            <div className="text-sm text-muted-foreground">{profile.phone}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div 
                        className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => navigate('/profile/edit-email')}
                      >
                        <div className="flex items-start gap-4">
                          <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                          <div>
                            <div className="font-medium mb-1">{t('profile.emailAddress')}</div>
                            <div className="text-sm text-muted-foreground">{profile.email}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className="ft-card-hover cursor-pointer"
                  onClick={() => navigate('/profile/settings')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Settings className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{t('profile.appSettings')}</h3>
                      <p className="text-sm text-muted-foreground">{t('profile.appSettingsDesc')}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className="ft-card-hover cursor-pointer"
                  onClick={() => navigate('/profile/contact-us')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <HelpCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{t('profile.contactUs')}</h3>
                      <p className="text-sm text-muted-foreground">{t('profile.contactUsDesc')}</p>
                    </div>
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

export default ProfilePage;
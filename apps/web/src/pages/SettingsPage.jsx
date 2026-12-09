import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Moon, Sun, Globe, Shield, ChevronRight, Smartphone, KeyRound } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext.jsx';
import { useCustomerProfile } from '@/contexts/CustomerProfileContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

function SettingsPage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { profile } = useCustomerProfile();
  const { language, setLanguage, t } = useTranslation();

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
        <title>{t('settings.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/profile')}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('settings.backToProfile')}
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                {t('settings.title')}
              </h1>
              <p className="text-muted-foreground">{t('settings.subtitle')}</p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Appearance Section */}
              <motion.div variants={itemVariants}>
                <Card className="shadow-sm">
                  <CardHeader className="bg-muted/30 border-b border-border">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Sun className="w-5 h-5 text-amber-500" />
                      {t('settings.appearance')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <RadioGroup 
                      value={theme} 
                      onValueChange={setTheme}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div>
                        <RadioGroupItem value="light" id="theme-light" className="peer sr-only" />
                        <Label
                          htmlFor="theme-light"
                          className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                        >
                          <Sun className="mb-3 h-6 w-6" />
                          {t('settings.lightMode')}
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="dark" id="theme-dark" className="peer sr-only" />
                        <Label
                          htmlFor="theme-dark"
                          className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                        >
                          <Moon className="mb-3 h-6 w-6" />
                          {t('settings.darkMode')}
                        </Label>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Language Section */}
              <motion.div variants={itemVariants}>
                <Card className="shadow-sm">
                  <CardHeader className="bg-muted/30 border-b border-border">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Globe className="w-5 h-5 text-blue-500" />
                      {t('settings.language')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <RadioGroup 
                      value={language} 
                      onValueChange={setLanguage}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="en" id="lang-en" />
                        <Label htmlFor="lang-en" className="text-base font-medium cursor-pointer">{t('settings.english')}</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="fr" id="lang-fr" />
                        <Label htmlFor="lang-fr" className="text-base font-medium cursor-pointer">{t('settings.french')}</Label>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Security Section */}
              <motion.div variants={itemVariants}>
                <Card className="shadow-sm overflow-hidden">
                  <CardHeader className="bg-muted/30 border-b border-border">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Shield className="w-5 h-5 text-green-500" />
                      {t('settings.security')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      <div 
                        className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => navigate('/profile/settings/security')}
                      >
                        <div className="flex items-center gap-4">
                          <Shield className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{t('settings.twoStepAuth')}</div>
                            <div className="text-sm text-muted-foreground">
                              {profile.preferences.twoStepAuth.enabled ? t('settings.enabled') : t('settings.disabled')}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors">
                        <div className="flex items-center gap-4">
                          <KeyRound className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{t('settings.changePassword')}</div>
                            <div className="text-sm text-muted-foreground">Last changed 3 months ago</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-muted/50 cursor-pointer transition-colors">
                        <div className="flex items-center gap-4">
                          <Smartphone className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{t('settings.trustedDevices')}</div>
                            <div className="text-sm text-muted-foreground">Manage devices that skip 2FA</div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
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

export default SettingsPage;
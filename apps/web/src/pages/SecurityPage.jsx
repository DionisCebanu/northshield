import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ShieldCheck, Smartphone, Laptop, Clock } from 'lucide-react';
import { useCustomerProfile } from '@/contexts/CustomerProfileContext.jsx';
import { useTranslation } from '@/hooks/useTranslation.js';

function SecurityPage() {
  const navigate = useNavigate();
  const { profile, updateTwoStepAuth } = useCustomerProfile();
  const { twoStepAuth } = profile.preferences;
  const { t, language } = useTranslation();

  const handleToggle2FA = (checked) => {
    updateTwoStepAuth({ enabled: checked });
  };

  const handleTriggerChange = (triggerId, checked) => {
    let newTriggers = [...twoStepAuth.triggers];
    if (checked) {
      if (!newTriggers.includes(triggerId)) newTriggers.push(triggerId);
    } else {
      newTriggers = newTriggers.filter(t => t !== triggerId);
    }
    updateTwoStepAuth({ triggers: newTriggers });
  };

  const mockDevices = [
    { id: 1, name: 'iPhone 14 Pro', location: 'Vancouver, BC', lastActive: 'Active now', icon: Smartphone },
    { id: 2, name: 'MacBook Air', location: 'Vancouver, BC', lastActive: '2 days ago', icon: Laptop }
  ];

  const mockActivity = [
    { id: 1, action: 'Successful login', device: 'iPhone 14 Pro', time: 'Today, 09:41 AM' },
    { id: 2, action: 'Transfer completed', device: 'iPhone 14 Pro', time: 'Yesterday, 02:15 PM' },
    { id: 3, action: 'Successful login', device: 'MacBook Air', time: 'Mar 24, 11:30 AM' }
  ];

  return (
    <>
      <Helmet>
        <title>{t('security.title')} - NorthShield Bank</title>
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Button
              variant="ghost"
              onClick={() => navigate(ROUTES.SETTINGS)}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('common.back')}
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                {t('security.title')}
              </h1>
              <p className="text-muted-foreground">{t('security.subtitle')}</p>
            </div>

            <div className="space-y-6">
              <Card className="shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <ShieldCheck className="w-5 h-5 text-green-500" />
                        {t('settings.twoStepAuth')}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {t('security.twoStepDesc')}
                      </CardDescription>
                    </div>
                    <Switch 
                      checked={twoStepAuth.enabled} 
                      onCheckedChange={handleToggle2FA} 
                    />
                  </div>
                </CardHeader>
                
                {twoStepAuth.enabled && (
                  <CardContent className="p-6">
                    <h4 className="font-medium mb-4">{t('security.requireCode')}</h4>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="trigger-app" 
                          checked={twoStepAuth.triggers.includes('login_app')}
                          onCheckedChange={(c) => handleTriggerChange('login_app', c)}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor="trigger-app" className="font-medium cursor-pointer">{t('security.triggerApp')}</Label>
                          <p className="text-sm text-muted-foreground">{t('security.triggerAppDesc')}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="trigger-web" 
                          checked={twoStepAuth.triggers.includes('login_web')}
                          onCheckedChange={(c) => handleTriggerChange('login_web', c)}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor="trigger-web" className="font-medium cursor-pointer">{t('security.triggerWeb')}</Label>
                          <p className="text-sm text-muted-foreground">{t('security.triggerWebDesc')}</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="trigger-risk" 
                          checked={twoStepAuth.triggers.includes('high_risk_tx')}
                          onCheckedChange={(c) => handleTriggerChange('high_risk_tx', c)}
                        />
                        <div className="grid gap-1.5 leading-none">
                          <Label htmlFor="trigger-risk" className="font-medium cursor-pointer">{t('security.triggerRisk')}</Label>
                          <p className="text-sm text-muted-foreground">{t('security.triggerRiskDesc')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle className="text-lg">{t('security.trustedDevices')}</CardTitle>
                  <CardDescription>{t('security.trustedDevicesDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {mockDevices.map(device => {
                      const Icon = device.icon;
                      return (
                        <div key={device.id} className="p-4 sm:p-6 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                              <Icon className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div>
                              <div className="font-medium">{device.name}</div>
                              <div className="text-sm text-muted-foreground">{device.location} • {device.lastActive}</div>
                            </div>
                          </div>
                          <Button type="button" disabled title={language === 'fr' ? 'Appareil fictif' : 'Demo device; no live device management'} variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            {t('security.remove')}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border">
                  <CardTitle className="text-lg">{t('security.recentActivity')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {mockActivity.map(activity => (
                      <div key={activity.id} className="p-4 sm:p-6 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <Clock className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium">{activity.action}</div>
                          <div className="text-sm text-muted-foreground">{activity.device} • {activity.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

      </div>
    </>
  );
}

export default SecurityPage;
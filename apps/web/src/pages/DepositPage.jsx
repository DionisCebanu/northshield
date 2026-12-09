import { ROUTES } from '@/routes/paths.js';

import React, { useState, useEffect, useRef } from 'react';
import { useSafeBack } from '@/routes/useSafeBack.js';
import { Helmet } from 'react-helmet';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { QrCode, Camera, Smartphone, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation.js';
import { useAccounts } from '@/hooks/useAccounts.js';

function DepositPage() {
  const { accountId } = useParams();
  const navigate = useNavigate();
  const goBack = useSafeBack(ROUTES.DASHBOARD);
  const { t } = useTranslation();
  const { accounts } = useAccounts();
  
  const [isMobile, setIsMobile] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

  const account = accounts.find(acc => acc.id === accountId);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      // Fallback to simulated view if camera fails
      setCameraActive(true);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  const handleClose = () => {
    stopCamera();
    goBack();
  };

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>{`${t('deposit.title')} - NorthShield Bank`}</title>
        <meta name="description" content="Deposit a cheque using your mobile device." />
      </Helmet>

      <div className="flex-1 flex flex-col bg-background">

        <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <Button
              variant="ghost"
              onClick={handleClose}
              className="mb-6 transition-all duration-200 active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('common.back')}
            </Button>

            <Card className="shadow-lg border-border overflow-hidden">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl font-bold">{t('deposit.title')}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 flex flex-col items-center justify-center space-y-8">
                
                {account && (
                  <div className="text-center bg-muted/50 w-full py-3 rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">{t('deposit.accountNumber')}</div>
                    <div className="font-mono text-lg font-medium">{account.accountNumber}</div>
                  </div>
                )}

                {isMobile ? (
                  <div className="w-full space-y-6 text-center">
                    {cameraActive ? (
                      <div className="w-full aspect-[4/3] bg-black rounded-xl overflow-hidden relative flex items-center justify-center shadow-inner">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                        {!videoRef.current?.srcObject && (
                          <div className="absolute inset-0 flex items-center justify-center text-white/50 border-2 border-dashed border-white/30 m-4 rounded-lg">
                            Camera View Placeholder
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
                          <Smartphone className="w-10 h-10 text-primary" />
                        </div>
                        <p className="text-base text-muted-foreground px-4">
                          {t('deposit.mobileInstruction')}
                        </p>
                        <Button className="w-full mt-6" size="lg" onClick={startCamera}>
                          <Camera className="w-5 h-5 mr-2" />
                          {t('deposit.openCamera')}
                        </Button>
                      </>
                    )}
                    <Button variant="outline" className="w-full" onClick={handleClose}>
                      {t('deposit.cancel')}
                    </Button>
                  </div>
                ) : (
                  <div className="w-full space-y-6 text-center">
                    <div className="w-56 h-56 bg-white border-2 border-border rounded-2xl flex items-center justify-center mx-auto p-4 shadow-sm">
                      <QrCode className="w-full h-full text-slate-800" />
                    </div>
                    <p className="text-base text-muted-foreground px-4 max-w-xs mx-auto">
                      {t('deposit.desktopInstruction')}
                    </p>
                    <Button variant="outline" className="w-full mt-6" onClick={handleClose}>
                      {t('deposit.close')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </main>

      </div>
    </>
  );
}

export default DepositPage;

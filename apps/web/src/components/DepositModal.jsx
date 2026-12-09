
import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { QrCode, Camera, Smartphone } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation.js';

function DepositModal({ isOpen, onClose, account }) {
  const { t } = useTranslation();
  const [isMobile, setIsMobile] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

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
    onClose();
  };

  if (!account) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('depositModal.title')}</DialogTitle>
          <DialogDescription>
            {t('depositModal.subtitle')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 flex flex-col items-center justify-center space-y-6">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">{t('depositModal.accountNumber')}</div>
            <div className="font-mono text-lg font-medium">{account.accountNumber}</div>
          </div>

          {isMobile ? (
            <div className="w-full space-y-4 text-center">
              {cameraActive ? (
                <div className="w-full aspect-[4/3] bg-black rounded-xl overflow-hidden relative flex items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  {!videoRef.current?.srcObject && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50 border-2 border-dashed border-white/30 m-4 rounded-lg">
                      Camera View Placeholder
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground px-4">
                    {t('depositModal.mobileDepositDesc')}
                  </p>
                  <Button className="w-full mt-4" size="lg" onClick={startCamera}>
                    <Camera className="w-5 h-5 mr-2" />
                    {t('depositModal.openCamera')}
                  </Button>
                </>
              )}
              <Button variant="outline" className="w-full" onClick={handleClose}>
                {t('depositModal.cancel')}
              </Button>
            </div>
          ) : (
            <div className="w-full space-y-4 text-center">
              <div className="w-48 h-48 bg-white border-2 border-border rounded-xl flex items-center justify-center mx-auto p-4 shadow-sm">
                <QrCode className="w-full h-full text-slate-800" />
              </div>
              <p className="text-sm text-muted-foreground px-4">
                {t('depositModal.scanQrDesc')}
              </p>
              <Button variant="outline" className="w-full mt-4" onClick={handleClose}>
                {t('depositModal.close')}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default DepositModal;

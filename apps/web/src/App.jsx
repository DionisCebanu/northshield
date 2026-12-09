
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { TranslationProvider } from './contexts/TranslationContext.jsx';
import { CustomerProfileProvider } from './contexts/CustomerProfileContext.jsx';
import { FastTransferProvider } from './contexts/FastTransferContext.jsx';
import { GlobalTransferProvider } from './contexts/GlobalTransferContext.jsx';
import { NotificationProvider } from './contexts/NotificationContext.jsx';

import AppRoutes from './routes/AppRoutes.jsx';
import { Toaster } from 'sonner';

function App() {
  return (
    <ThemeProvider>
      <TranslationProvider>
        <NotificationProvider>
          <CustomerProfileProvider>
            <FastTransferProvider>
              <GlobalTransferProvider>
                <Router>
                  <ScrollToTop />
                  <AppRoutes />
                  <Toaster position="top-right" />
                </Router>
              </GlobalTransferProvider>
            </FastTransferProvider>
          </CustomerProfileProvider>
        </NotificationProvider>
      </TranslationProvider>
    </ThemeProvider>
  );
}

export default App;

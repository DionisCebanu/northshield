
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { TranslationProvider } from './contexts/TranslationContext.jsx';
import { CustomerProfileProvider } from './contexts/CustomerProfileContext.jsx';
import { FastTransferProvider } from './contexts/FastTransferContext.jsx';
import { GlobalTransferProvider } from './contexts/GlobalTransferContext.jsx';
import { NotificationProvider } from './contexts/NotificationContext.jsx';

import DashboardPage from './pages/DashboardPage.jsx';
import AccountsHubPage from './pages/AccountsHubPage.jsx';
import DebitCardDetailsPage from './pages/DebitCardDetailsPage.jsx';
import CreditCardDetailsPage from './pages/CreditCardDetailsPage.jsx';
import AccountDetailsPage from './pages/AccountDetailsPage.jsx';
import TransactionDetailsPage from './pages/TransactionDetailsPage.jsx';
import InvestingProductsPage from './pages/InvestingProductsPage.jsx';
import InvestingProductDetailsPage from './pages/InvestingProductDetailsPage.jsx';
import CreditProductsPage from './pages/CreditProductsPage.jsx';
import LineOfCreditDetailsPage from './pages/LineOfCreditDetailsPage.jsx';
import MortgageDetailsPage from './pages/MortgageDetailsPage.jsx';

// Payment Flows
import CreditCardPaymentPage from './pages/CreditCardPaymentPage.jsx';
import LineOfCreditPaymentPage from './pages/LineOfCreditPaymentPage.jsx';
import MortgagePaymentPage from './pages/MortgagePaymentPage.jsx';

// Transfer Pages
import TransferPage from './pages/TransferPage.jsx';
import TransferSuccessPage from './pages/TransferSuccessPage.jsx';

// Deposit Pages
import DepositPage from './pages/DepositPage.jsx';

// Bill Payments Pages
import BillPaymentsPage from './pages/BillPaymentsPage.jsx';
import AddPayeePage from './pages/AddPayeePage.jsx';
import EditPayeePage from './pages/EditPayeePage.jsx';
import PayBillPage from './pages/PayBillPage.jsx';
import BillPaymentHistoryPage from './pages/BillPaymentHistoryPage.jsx';
import BillPaymentDetailsPage from './pages/BillPaymentDetailsPage.jsx';

// FastTransfer Pages
import FastTransferPage from './pages/FastTransferPage.jsx';
import SendMoneyPage from './pages/SendMoneyPage.jsx';
import RequestMoneyPage from './pages/RequestMoneyPage.jsx';
import RecipientsPage from './pages/RecipientsPage.jsx';
import EditRecipientPage from './pages/EditRecipientPage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import TransferDetailsPage from './pages/TransferDetailsPage.jsx';

// Global Transfer Pages
import GlobalTransferPage from './pages/GlobalTransferPage.jsx';
import CountrySelectionPage from './pages/CountrySelectionPage.jsx';
import TransferMethodPage from './pages/TransferMethodPage.jsx';
import BankAccountTransferPage from './pages/BankAccountTransferPage.jsx';
import VisaDirectTransferPage from './pages/VisaDirectTransferPage.jsx';
import TransferConfirmationPage from './pages/TransferConfirmationPage.jsx';
import GlobalTransferHistoryPage from './pages/GlobalTransferHistoryPage.jsx';
import GlobalTransferDetailsPage from './pages/GlobalTransferDetailsPage.jsx';

// Profile Pages
import ProfilePage from './pages/ProfilePage.jsx';
import EditAddressPage from './pages/EditAddressPage.jsx';
import EditPhonePage from './pages/EditPhonePage.jsx';
import EditEmailPage from './pages/EditEmailPage.jsx';
import ContactUsPage from './pages/ContactUsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import SecurityPage from './pages/SecurityPage.jsx';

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
                  <div className="pb-safe md:pb-0">
                    <Routes>
                      <Route path="/" element={<DashboardPage />} />
                      <Route path="/accounts" element={<AccountsHubPage />} />
                      <Route path="/debit-card/:id" element={<DebitCardDetailsPage />} />
                      <Route path="/credit-card/:id" element={<CreditCardDetailsPage />} />
                      <Route path="/account/:id" element={<AccountDetailsPage />} />
                      <Route path="/transaction/:id" element={<TransactionDetailsPage />} />
                      <Route path="/investing" element={<InvestingProductsPage />} />
                      <Route path="/investing/:id" element={<InvestingProductDetailsPage />} />
                      <Route path="/credit-products" element={<CreditProductsPage />} />
                      <Route path="/credit-products/loc/:id" element={<LineOfCreditDetailsPage />} />
                      <Route path="/credit-products/mortgage/:id" element={<MortgageDetailsPage />} />
                      
                      {/* Payment Flows */}
                      <Route path="/cards/credit/:id/pay" element={<CreditCardPaymentPage />} />
                      <Route path="/line-of-credit/pay" element={<LineOfCreditPaymentPage />} />
                      <Route path="/mortgages/pay" element={<MortgagePaymentPage />} />

                      {/* Transfer Routes */}
                      <Route path="/transfer" element={<TransferPage />} />
                      <Route path="/transfer/confirm" element={<TransferPage />} />
                      <Route path="/transfer/success" element={<TransferSuccessPage />} />

                      {/* Deposit Routes */}
                      <Route path="/deposit" element={<DepositPage />} />
                      <Route path="/deposit/:accountId" element={<DepositPage />} />

                      {/* Bill Payments Routes */}
                      <Route path="/payments" element={<BillPaymentsPage />} />
                      <Route path="/payments/add-payee" element={<AddPayeePage />} />
                      <Route path="/payments/edit-payee/:id" element={<EditPayeePage />} />
                      <Route path="/payments/pay/:payeeId" element={<PayBillPage />} />
                      <Route path="/payments/history" element={<BillPaymentHistoryPage />} />
                      <Route path="/payments/payment/:paymentId" element={<BillPaymentDetailsPage />} />
                      
                      {/* FastTransfer Routes */}
                      <Route path="/fasttransfer" element={<FastTransferPage />} />
                      <Route path="/fasttransfer/send" element={<SendMoneyPage />} />
                      <Route path="/fasttransfer/request" element={<RequestMoneyPage />} />
                      <Route path="/fasttransfer/recipients" element={<RecipientsPage />} />
                      <Route path="/fasttransfer/recipients/edit/:id" element={<EditRecipientPage />} />
                      <Route path="/fasttransfer/history" element={<HistoryPage />} />
                      <Route path="/fasttransfer/transfer/:id" element={<TransferDetailsPage />} />

                      {/* Global Transfer Routes */}
                      <Route path="/fasttransfer/global" element={<GlobalTransferPage />} />
                      <Route path="/fasttransfer/global/new" element={<CountrySelectionPage />} />
                      <Route path="/fasttransfer/global/method" element={<TransferMethodPage />} />
                      <Route path="/fasttransfer/global/bank-account" element={<BankAccountTransferPage />} />
                      <Route path="/fasttransfer/global/visa-direct" element={<VisaDirectTransferPage />} />
                      <Route path="/fasttransfer/global/confirm" element={<TransferConfirmationPage />} />
                      <Route path="/fasttransfer/global/history" element={<GlobalTransferHistoryPage />} />
                      <Route path="/fasttransfer/global/transfer/:id" element={<GlobalTransferDetailsPage />} />

                      {/* Profile Routes */}
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/profile/edit-address" element={<EditAddressPage />} />
                      <Route path="/profile/edit-phone" element={<EditPhonePage />} />
                      <Route path="/profile/edit-email" element={<EditEmailPage />} />
                      <Route path="/profile/contact-us" element={<ContactUsPage />} />
                      <Route path="/profile/settings" element={<SettingsPage />} />
                      <Route path="/profile/settings/security" element={<SecurityPage />} />
                    </Routes>
                  </div>
                  <MobileBottomNav />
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

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from '@/layouts/AppLayout.jsx';
import { ROUTES } from './paths.js';
import DashboardPage from '@/pages/DashboardPage.jsx';
import AccountsHubPage from '@/pages/AccountsHubPage.jsx';
import DebitCardDetailsPage from '@/pages/DebitCardDetailsPage.jsx';
import CreditCardDetailsPage from '@/pages/CreditCardDetailsPage.jsx';
import AccountDetailsPage from '@/pages/AccountDetailsPage.jsx';
import TransactionDetailsPage from '@/pages/TransactionDetailsPage.jsx';
import InvestingProductsPage from '@/pages/InvestingProductsPage.jsx';
import InvestingProductDetailsPage from '@/pages/InvestingProductDetailsPage.jsx';
import CreditProductsPage from '@/pages/CreditProductsPage.jsx';
import LineOfCreditDetailsPage from '@/pages/LineOfCreditDetailsPage.jsx';
import MortgageDetailsPage from '@/pages/MortgageDetailsPage.jsx';

// Payment Flows
import CreditCardPaymentPage from '@/pages/CreditCardPaymentPage.jsx';
import LineOfCreditPaymentPage from '@/pages/LineOfCreditPaymentPage.jsx';
import MortgagePaymentPage from '@/pages/MortgagePaymentPage.jsx';

// Transfer Pages
import TransferPage from '@/pages/TransferPage.jsx';
import TransferSuccessPage from '@/pages/TransferSuccessPage.jsx';

// Deposit Pages
import DepositPage from '@/pages/DepositPage.jsx';

// Bill Payments Pages
import BillPaymentsPage from '@/pages/BillPaymentsPage.jsx';
import AddPayeePage from '@/pages/AddPayeePage.jsx';
import EditPayeePage from '@/pages/EditPayeePage.jsx';
import PayBillPage from '@/pages/PayBillPage.jsx';
import BillPaymentHistoryPage from '@/pages/BillPaymentHistoryPage.jsx';
import BillPaymentDetailsPage from '@/pages/BillPaymentDetailsPage.jsx';

// FastTransfer Pages
import FastTransferPage from '@/pages/FastTransferPage.jsx';
import SendMoneyPage from '@/pages/SendMoneyPage.jsx';
import RequestMoneyPage from '@/pages/RequestMoneyPage.jsx';
import RecipientsPage from '@/pages/RecipientsPage.jsx';
import EditRecipientPage from '@/pages/EditRecipientPage.jsx';
import HistoryPage from '@/pages/HistoryPage.jsx';
import TransferDetailsPage from '@/pages/TransferDetailsPage.jsx';

// Global Transfer Pages
import GlobalTransferPage from '@/pages/GlobalTransferPage.jsx';
import CountrySelectionPage from '@/pages/CountrySelectionPage.jsx';
import TransferMethodPage from '@/pages/TransferMethodPage.jsx';
import BankAccountTransferPage from '@/pages/BankAccountTransferPage.jsx';
import VisaDirectTransferPage from '@/pages/VisaDirectTransferPage.jsx';
import TransferConfirmationPage from '@/pages/TransferConfirmationPage.jsx';
import GlobalTransferHistoryPage from '@/pages/GlobalTransferHistoryPage.jsx';
import GlobalTransferDetailsPage from '@/pages/GlobalTransferDetailsPage.jsx';

// Profile Pages
import ProfilePage from '@/pages/ProfilePage.jsx';
import EditAddressPage from '@/pages/EditAddressPage.jsx';
import EditPhonePage from '@/pages/EditPhonePage.jsx';
import EditEmailPage from '@/pages/EditEmailPage.jsx';
import ContactUsPage from '@/pages/ContactUsPage.jsx';
import SettingsPage from '@/pages/SettingsPage.jsx';
import SecurityPage from '@/pages/SecurityPage.jsx';

import TransactionsPage from '@/pages/TransactionsPage.jsx';
import LegalPlaceholderPage from '@/pages/LegalPlaceholderPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.ACCOUNTS_HUB} element={<AccountsHubPage />} />
        <Route path={ROUTES.DEBIT_CARD_DETAILS} element={<DebitCardDetailsPage />} />
        <Route path={ROUTES.CREDIT_CARD_DETAILS} element={<CreditCardDetailsPage />} />
        <Route path={ROUTES.ACCOUNT_DETAILS} element={<AccountDetailsPage />} />
        <Route path={ROUTES.TRANSACTION_DETAILS} element={<TransactionDetailsPage />} />
        <Route path={ROUTES.INVESTING_PRODUCTS} element={<InvestingProductsPage />} />
        <Route path={ROUTES.INVESTING_PRODUCT_DETAILS} element={<InvestingProductDetailsPage />} />
        <Route path={ROUTES.CREDIT_PRODUCTS} element={<CreditProductsPage />} />
        <Route path={ROUTES.LINE_OF_CREDIT_DETAILS} element={<LineOfCreditDetailsPage />} />
        <Route path={ROUTES.MORTGAGE_DETAILS} element={<MortgageDetailsPage />} />
        <Route path={ROUTES.CREDIT_CARD_PAYMENT} element={<CreditCardPaymentPage />} />
        <Route path={ROUTES.LINE_OF_CREDIT_PAYMENT} element={<LineOfCreditPaymentPage />} />
        <Route path={ROUTES.MORTGAGE_PAYMENT} element={<MortgagePaymentPage />} />
        <Route path={ROUTES.TRANSFER} element={<TransferPage />} />
        <Route path={ROUTES.TRANSFER_CONFIRM} element={<TransferPage />} />
        <Route path={ROUTES.TRANSFER_SUCCESS} element={<TransferSuccessPage />} />
        <Route path={ROUTES.DEPOSIT} element={<DepositPage />} />
        <Route path={ROUTES.DEPOSIT_ACCOUNT} element={<DepositPage />} />
        <Route path={ROUTES.BILL_PAYMENTS} element={<BillPaymentsPage />} />
        <Route path={ROUTES.ADD_PAYEE} element={<AddPayeePage />} />
        <Route path={ROUTES.EDIT_PAYEE} element={<EditPayeePage />} />
        <Route path={ROUTES.PAY_BILL} element={<PayBillPage />} />
        <Route path={ROUTES.BILL_PAYMENT_HISTORY} element={<BillPaymentHistoryPage />} />
        <Route path={ROUTES.BILL_PAYMENT_DETAILS} element={<BillPaymentDetailsPage />} />
        <Route path={ROUTES.FAST_TRANSFER} element={<FastTransferPage />} />
        <Route path={ROUTES.SEND_MONEY} element={<SendMoneyPage />} />
        <Route path={ROUTES.REQUEST_MONEY} element={<RequestMoneyPage />} />
        <Route path={ROUTES.RECIPIENTS} element={<RecipientsPage />} />
        <Route path={ROUTES.EDIT_RECIPIENT} element={<EditRecipientPage />} />
        <Route path={ROUTES.HISTORY} element={<HistoryPage />} />
        <Route path={ROUTES.TRANSFER_DETAILS} element={<TransferDetailsPage />} />
        <Route path={ROUTES.GLOBAL_TRANSFER} element={<GlobalTransferPage />} />
        <Route path={ROUTES.COUNTRY_SELECTION} element={<CountrySelectionPage />} />
        <Route path={ROUTES.TRANSFER_METHOD} element={<TransferMethodPage />} />
        <Route path={ROUTES.BANK_ACCOUNT_TRANSFER} element={<BankAccountTransferPage />} />
        <Route path={ROUTES.VISA_DIRECT_TRANSFER} element={<VisaDirectTransferPage />} />
        <Route path={ROUTES.TRANSFER_CONFIRMATION} element={<TransferConfirmationPage />} />
        <Route path={ROUTES.GLOBAL_TRANSFER_HISTORY} element={<GlobalTransferHistoryPage />} />
        <Route path={ROUTES.GLOBAL_TRANSFER_DETAILS} element={<GlobalTransferDetailsPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.EDIT_ADDRESS} element={<EditAddressPage />} />
        <Route path={ROUTES.EDIT_PHONE} element={<EditPhonePage />} />
        <Route path={ROUTES.EDIT_EMAIL} element={<EditEmailPage />} />
        <Route path={ROUTES.CONTACT_US} element={<ContactUsPage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        <Route path={ROUTES.SECURITY} element={<SecurityPage />} />
        <Route path={ROUTES.TRANSACTIONS} element={<TransactionsPage />} />
        <Route path={ROUTES.PRIVACY} element={<LegalPlaceholderPage />} />
        <Route path={ROUTES.TERMS} element={<LegalPlaceholderPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

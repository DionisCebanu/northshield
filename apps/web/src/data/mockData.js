// Mock data for NorthShield Bank application

export const debitCards = [
  {
    id: 'db-1',
    cardType: 'Visa Debit',
    lastFourDigits: '4782',
    status: 'Active',
    expiryDate: '08/28',
    cardholderName: 'Dionis Prifti',
    linkedAccountId: 'acc-1'
  },
  {
    id: 'db-2',
    cardType: 'Mastercard Debit',
    lastFourDigits: '3291',
    status: 'Active',
    expiryDate: '11/27',
    cardholderName: 'Dionis Prifti',
    linkedAccountId: 'acc-2'
  }
];

export const creditCards = [
  {
    id: 'cc-1',
    cardType: 'Visa Platinum',
    lastFourDigits: '8456',
    status: 'Active',
    availableCredit: 8247.50,
    creditLimit: 12000,
    currentBalance: 3752.50,
    minimumPayment: 187.63,
    dueDate: '2026-04-15',
    cardholderName: 'Dionis Prifti',
    expiryDate: '03/29'
  },
  {
    id: 'cc-2',
    cardType: 'Mastercard World Elite',
    lastFourDigits: '2918',
    status: 'Active',
    availableCredit: 14328.75,
    creditLimit: 18000,
    currentBalance: 3671.25,
    minimumPayment: 183.56,
    dueDate: '2026-04-22',
    cardholderName: 'Dionis Prifti',
    expiryDate: '06/30'
  }
];

export const accounts = [
  {
    id: 'acc-1',
    accountType: 'Chequing',
    accountNumber: '****7234',
    availableBalance: 4827.43,
    currentBalance: 4827.43,
    linkedCards: ['db-1'],
    directDeposit: {
      transitNumber: '10293',
      institutionNumber: '004',
      accountNumber: '098767234'
    }
  },
  {
    id: 'acc-2',
    accountType: 'Savings',
    accountNumber: '****9156',
    availableBalance: 18942.67,
    currentBalance: 18942.67,
    linkedCards: ['db-2'],
    directDeposit: {
      transitNumber: '10293',
      institutionNumber: '004',
      accountNumber: '098769156'
    }
  },
  {
    id: 'acc-3',
    accountType: 'High Interest Savings',
    accountNumber: '****4521',
    availableBalance: 32156.89,
    currentBalance: 32156.89,
    linkedCards: [],
    directDeposit: {
      transitNumber: '10293',
      institutionNumber: '004',
      accountNumber: '098764521'
    }
  }
];

export const transactions = [
  {
    id: 'tx-1',
    title: 'Salary Deposit',
    merchant: 'TechCorp Solutions',
    date: '2026-03-24',
    amount: 4250.00,
    type: 'Income',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: null,
    description: 'Bi-weekly salary deposit'
  },
  {
    id: 'tx-2',
    title: 'Grocery Shopping',
    merchant: 'Whole Foods Market',
    date: '2026-03-23',
    amount: -127.84,
    type: 'Expense',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: 'db-1',
    description: 'Weekly grocery shopping'
  },
  {
    id: 'tx-3',
    title: 'Online Purchase',
    merchant: 'Amazon.ca',
    date: '2026-03-22',
    amount: -89.47,
    type: 'Expense',
    status: 'Completed',
    accountId: null,
    cardId: 'cc-1',
    description: 'Electronics and home supplies'
  },
  {
    id: 'tx-4',
    title: 'Restaurant',
    merchant: 'Coastal Bistro',
    date: '2026-03-21',
    amount: -67.32,
    type: 'Expense',
    status: 'Completed',
    accountId: null,
    cardId: 'cc-1',
    description: 'Dinner with friends'
  },
  {
    id: 'tx-5',
    title: 'Transfer to Savings',
    merchant: 'Internal Transfer',
    date: '2026-03-20',
    amount: -500.00,
    type: 'Transfer',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: null,
    description: 'Monthly savings transfer'
  },
  {
    id: 'tx-6',
    title: 'Gas Station',
    merchant: 'Shell',
    date: '2026-03-19',
    amount: -54.23,
    type: 'Expense',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: 'db-1',
    description: 'Fuel purchase'
  },
  {
    id: 'tx-7',
    title: 'Coffee Shop',
    merchant: 'Meridian Roasters',
    date: '2026-03-18',
    amount: -8.75,
    type: 'Expense',
    status: 'Completed',
    accountId: null,
    cardId: 'cc-2',
    description: 'Morning coffee'
  },
  {
    id: 'tx-8',
    title: 'Freelance Payment',
    merchant: 'Design Studio Inc',
    date: '2026-03-17',
    amount: 850.00,
    type: 'Income',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: null,
    description: 'Consulting project payment'
  },
  {
    id: 'tx-9',
    title: 'Subscription',
    merchant: 'Netflix',
    date: '2026-03-16',
    amount: -16.99,
    type: 'Expense',
    status: 'Completed',
    accountId: null,
    cardId: 'cc-1',
    description: 'Monthly streaming subscription'
  },
  {
    id: 'tx-10',
    title: 'Pharmacy',
    merchant: 'Shoppers Drug Mart',
    date: '2026-03-15',
    amount: -42.18,
    type: 'Expense',
    status: 'Completed',
    accountId: 'acc-1',
    cardId: 'db-1',
    description: 'Prescription and health products'
  }
];

export const investingProducts = [
  {
    id: 'inv-1',
    productType: 'TFSA',
    balance: 47823.56,
    dayChange: 342.18,
    dayChangePercent: 0.72,
    totalGainLoss: 8234.67,
    totalGainLossPercent: 20.8,
    holdings: [
      {
        id: 'h-1',
        symbol: 'VGRO',
        name: 'Vanguard Growth ETF',
        quantity: 450,
        avgPrice: 32.45,
        currentPrice: 34.82,
        totalValue: 15669.00,
        gainLoss: 1066.50,
        gainLossPercent: 7.3
      },
      {
        id: 'h-2',
        symbol: 'VFV',
        name: 'Vanguard S&P 500 Index',
        quantity: 280,
        avgPrice: 78.20,
        currentPrice: 84.15,
        totalValue: 23562.00,
        gainLoss: 1666.00,
        gainLossPercent: 7.6
      },
      {
        id: 'h-3',
        symbol: 'XIC',
        name: 'iShares Core S&P/TSX',
        quantity: 320,
        avgPrice: 24.80,
        currentPrice: 26.85,
        totalValue: 8592.00,
        gainLoss: 656.00,
        gainLossPercent: 8.3
      }
    ],
    recentActivity: [
      {
        id: 'ra-1',
        date: '2026-03-20',
        type: 'Buy',
        symbol: 'VGRO',
        quantity: 25,
        price: 34.65,
        total: 866.25
      },
      {
        id: 'ra-2',
        date: '2026-03-15',
        type: 'Dividend',
        symbol: 'VFV',
        amount: 47.32
      }
    ]
  },
  {
    id: 'inv-2',
    productType: 'RRSP',
    balance: 92456.34,
    dayChange: -128.45,
    dayChangePercent: -0.14,
    totalGainLoss: 14567.89,
    totalGainLossPercent: 18.7,
    holdings: [
      {
        id: 'h-4',
        symbol: 'XEQT',
        name: 'iShares Core Equity ETF',
        quantity: 1200,
        avgPrice: 28.50,
        currentPrice: 31.24,
        totalValue: 37488.00,
        gainLoss: 3288.00,
        gainLossPercent: 9.6
      },
      {
        id: 'h-5',
        symbol: 'ZAG',
        name: 'BMO Aggregate Bond Index',
        quantity: 850,
        avgPrice: 15.80,
        currentPrice: 15.42,
        totalValue: 13107.00,
        gainLoss: -323.00,
        gainLossPercent: -2.4
      },
      {
        id: 'h-6',
        symbol: 'VDY',
        name: 'Vanguard FTSE Canadian High Div',
        quantity: 680,
        avgPrice: 42.30,
        currentPrice: 45.67,
        totalValue: 31055.60,
        gainLoss: 2291.60,
        gainLossPercent: 8.0
      }
    ],
    recentActivity: [
      {
        id: 'ra-3',
        date: '2026-03-18',
        type: 'Contribution',
        amount: 1000.00
      },
      {
        id: 'ra-4',
        date: '2026-03-12',
        type: 'Buy',
        symbol: 'XEQT',
        quantity: 30,
        price: 31.15,
        total: 934.50
      }
    ]
  },
  {
    id: 'inv-3',
    productType: 'Direct Investing',
    balance: 34782.91,
    dayChange: 567.23,
    dayChangePercent: 1.66,
    totalGainLoss: 5892.45,
    totalGainLossPercent: 20.4,
    holdings: [
      {
        id: 'h-7',
        symbol: 'AAPL',
        name: 'Apple Inc.',
        quantity: 85,
        avgPrice: 142.50,
        currentPrice: 168.24,
        totalValue: 14300.40,
        gainLoss: 2188.90,
        gainLossPercent: 18.1
      },
      {
        id: 'h-8',
        symbol: 'MSFT',
        name: 'Microsoft Corporation',
        quantity: 45,
        avgPrice: 285.30,
        currentPrice: 324.15,
        totalValue: 14586.75,
        gainLoss: 1748.25,
        gainLossPercent: 13.6
      },
      {
        id: 'h-9',
        symbol: 'SHOP.TO',
        name: 'Shopify Inc.',
        quantity: 72,
        avgPrice: 68.40,
        currentPrice: 81.32,
        totalValue: 5855.04,
        gainLoss: 931.44,
        gainLossPercent: 18.9
      }
    ],
    recentActivity: [
      {
        id: 'ra-5',
        date: '2026-03-22',
        type: 'Sell',
        symbol: 'TSLA',
        quantity: 15,
        price: 187.45,
        total: 2811.75
      },
      {
        id: 'ra-6',
        date: '2026-03-19',
        type: 'Buy',
        symbol: 'AAPL',
        quantity: 10,
        price: 165.80,
        total: 1658.00
      }
    ]
  }
];

export const creditProducts = [
  {
    id: 'loc-1',
    productType: 'Line of Credit',
    availableCredit: 18742.30,
    creditLimit: 25000,
    usedAmount: 6257.70,
    interestRate: 6.45,
    minimumPayment: 125.15,
    nextPaymentDate: '2026-04-10',
    paymentInfo: {
      lastPayment: 250.00,
      lastPaymentDate: '2026-03-10'
    },
    recentActivity: [
      {
        id: 'loc-tx-1',
        date: '2026-03-21',
        description: 'Home renovation materials',
        amount: -1250.00,
        balance: 6257.70
      },
      {
        id: 'loc-tx-2',
        date: '2026-03-10',
        description: 'Payment received',
        amount: 250.00,
        balance: 5007.70
      }
    ]
  },
  {
    id: 'mtg-1',
    productType: 'Mortgage',
    balance: 342567.89,
    originalAmount: 425000,
    interestRate: 4.89,
    paymentAmount: 2347.82,
    nextPaymentDate: '2026-04-01',
    paymentFrequency: 'Monthly',
    amortizationInfo: {
      remainingYears: 22,
      remainingMonths: 8,
      totalYears: 25
    },
    propertyInfo: {
      address: '847 Maple Ridge Drive',
      city: 'Vancouver',
      province: 'BC',
      estimatedValue: 785000
    },
    paymentHistory: [
      {
        id: 'mtg-pay-1',
        date: '2026-03-01',
        amount: 2347.82,
        principal: 1234.56,
        interest: 1113.26
      },
      {
        id: 'mtg-pay-2',
        date: '2026-02-01',
        amount: 2347.82,
        principal: 1229.45,
        interest: 1118.37
      }
    ]
  }
];
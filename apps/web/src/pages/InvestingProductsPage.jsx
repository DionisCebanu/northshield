import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import InvestingProductCard from '@/components/InvestingProductCard.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { investingProducts } from '@/data/mockData.js';

function InvestingProductsPage() {
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const totalPortfolioValue = investingProducts.reduce((sum, p) => sum + p.balance, 0);
  const totalDayChange = investingProducts.reduce((sum, p) => sum + p.dayChange, 0);
  const totalGainLoss = investingProducts.reduce((sum, p) => sum + p.totalGainLoss, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <Helmet>
        <title>Investing - NorthShield Bank</title>
        <meta name="description" content="Manage your investment portfolio including TFSA, RRSP, and Direct Investing accounts" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-12"
            >
              <motion.div variants={itemVariants}>
                <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  Investing
                </h1>
                <p className="text-lg text-muted-foreground">Manage your investment portfolio</p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <TrendingUp className="w-5 h-5" />
                      Total portfolio value
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {formatCurrency(totalPortfolioValue)}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <div className="opacity-80 mb-1">Today</div>
                        <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {totalDayChange > 0 ? '+' : ''}{formatCurrency(totalDayChange)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="opacity-80 mb-1">Total gain/loss</div>
                        <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {totalGainLoss > 0 ? '+' : ''}{formatCurrency(totalGainLoss)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Investment accounts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {investingProducts.map((product) => (
                    <InvestingProductCard
                      key={product.id}
                      product={product}
                      onClick={() => navigate(`/investing/${product.id}`)}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default InvestingProductsPage;
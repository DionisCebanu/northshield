import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CreditProductCard from '@/components/CreditProductCard.jsx';
import { creditProducts } from '@/data/mockData.js';

function CreditProductsPage() {
  const navigate = useNavigate();

  const lineOfCredit = creditProducts.find(p => p.productType === 'Line of Credit');
  const mortgage = creditProducts.find(p => p.productType === 'Mortgage');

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
        <title>Credit products - NorthShield Bank</title>
        <meta name="description" content="Manage your line of credit and mortgage accounts" />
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
                  Credit products
                </h1>
                <p className="text-lg text-muted-foreground">Manage your credit accounts</p>
              </motion.div>

              {lineOfCredit && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-6">Line of credit</h2>
                  <div className="max-w-md">
                    <CreditProductCard
                      product={lineOfCredit}
                      onClick={() => navigate(`/credit-products/loc/${lineOfCredit.id}`)}
                    />
                  </div>
                </motion.div>
              )}

              {mortgage && (
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-6">Mortgage</h2>
                  <div className="max-w-md">
                    <CreditProductCard
                      product={mortgage}
                      onClick={() => navigate(`/credit-products/mortgage/${mortgage.id}`)}
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default CreditProductsPage;
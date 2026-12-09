import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths.js';
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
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

      <div className="flex-1 flex flex-col bg-background">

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
                      onClick={() => navigate(generatePath(ROUTES.LINE_OF_CREDIT_DETAILS, { id: lineOfCredit.id }))}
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
                      onClick={() => navigate(generatePath(ROUTES.MORTGAGE_DETAILS, { id: mortgage.id }))}
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </main>

      </div>
    </>
  );
}

export default CreditProductsPage;
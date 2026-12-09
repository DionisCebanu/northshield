import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { investingProducts } from '@/data/mockData.js';

function InvestingProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = investingProducts.find(p => p.id === id);

  if (!product) {
    return (
      <>
        <Helmet>
          <title>Product not found - NorthShield Bank</title>
        </Helmet>
        <div className="min-h-screen flex flex-col bg-background">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Product not found</h1>
              <Button onClick={() => navigate('/investing')}>Return to investing</Button>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatPercent = (percent) => {
    return `${percent > 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-CA', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <>
      <Helmet>
        <title>{`${product.productType} - NorthShield Bank`}</title>
        <meta name="description" content={`View holdings and performance for your ${product.productType} account`} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <Button
                variant="ghost"
                onClick={() => navigate('/investing')}
                className="mb-4 transition-all duration-200 active:scale-[0.98]"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to investing
              </Button>

              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ letterSpacing: '-0.02em' }}>
                  {product.productType}
                </h1>
                <p className="text-lg text-muted-foreground">Investment account details</p>
              </div>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Account summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Total balance</div>
                      <div className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(product.balance)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Today</div>
                      <div className={`flex items-center gap-1 text-2xl font-bold ${product.dayChange > 0 ? 'text-green-600' : 'text-red-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {product.dayChange > 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                        {formatCurrency(Math.abs(product.dayChange))}
                        <span className="text-sm">({formatPercent(product.dayChangePercent)})</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Total gain/loss</div>
                      <div className={`text-2xl font-bold ${product.totalGainLoss > 0 ? 'text-green-600' : 'text-red-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                        {formatCurrency(Math.abs(product.totalGainLoss))}
                        <span className="text-sm ml-1">({formatPercent(product.totalGainLossPercent)})</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Holdings</h2>
                <Card className="shadow-lg">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="text-left p-4 font-medium">Symbol</th>
                            <th className="text-left p-4 font-medium">Name</th>
                            <th className="text-right p-4 font-medium">Quantity</th>
                            <th className="text-right p-4 font-medium">Current price</th>
                            <th className="text-right p-4 font-medium">Total value</th>
                            <th className="text-right p-4 font-medium">Gain/Loss</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {product.holdings.map((holding) => (
                            <tr key={holding.id} className="hover:bg-muted/50 transition-colors duration-200">
                              <td className="p-4 font-semibold">{holding.symbol}</td>
                              <td className="p-4">{holding.name}</td>
                              <td className="p-4 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>{holding.quantity}</td>
                              <td className="p-4 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(holding.currentPrice)}</td>
                              <td className="p-4 text-right font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(holding.totalValue)}</td>
                              <td className={`p-4 text-right font-semibold ${holding.gainLoss > 0 ? 'text-green-600' : 'text-red-600'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(Math.abs(holding.gainLoss))} ({formatPercent(holding.gainLossPercent)})
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Recent activity</h2>
                <Card className="shadow-lg">
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      {product.recentActivity.map((activity) => (
                        <div key={activity.id} className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Badge variant="outline">{activity.type}</Badge>
                            <div>
                              {activity.symbol && (
                                <div className="font-medium">{activity.symbol}</div>
                              )}
                              <div className="text-sm text-muted-foreground">{formatDate(activity.date)}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            {activity.quantity && activity.price && (
                              <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {activity.quantity} @ {formatCurrency(activity.price)}
                              </div>
                            )}
                            {activity.total && (
                              <div className="text-sm text-muted-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                Total: {formatCurrency(activity.total)}
                              </div>
                            )}
                            {activity.amount && (
                              <div className="font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
                                {formatCurrency(activity.amount)}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default InvestingProductDetailsPage;
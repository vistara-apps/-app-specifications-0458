import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart3, Zap } from 'lucide-react';

export function TradingInterface() {
  const [selectedPair, setSelectedPair] = useState('ETH/USDC');
  const [orderType, setOrderType] = useState('market');
  const [direction, setDirection] = useState('long');
  const [amount, setAmount] = useState('');
  const [leverage, setLeverage] = useState(1);

  const pairs = ['ETH/USDC', 'BTC/USDC', 'SOL/USDC', 'MATIC/USDC', 'ARB/USDC'];
  
  const marketData = {
    'ETH/USDC': { price: 2456.89, change: 2.3 },
    'BTC/USDC': { price: 42890.50, change: -1.2 },
    'SOL/USDC': { price: 98.45, change: 5.7 },
    'MATIC/USDC': { price: 0.89, change: 3.1 },
    'ARB/USDC': { price: 1.23, change: -0.8 },
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Trading Interface</h1>
        <p className="text-text-muted">
          Direct trading interface for manual positions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trading Panel */}
        <div className="lg:col-span-1">
          <div className="glass rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Place Order</h2>
            
            {/* Pair Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Trading Pair</label>
              <select
                value={selectedPair}
                onChange={(e) => setSelectedPair(e.target.value)}
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {pairs.map(pair => (
                  <option key={pair} value={pair}>{pair}</option>
                ))}
              </select>
            </div>

            {/* Direction */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Direction</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDirection('long')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md font-medium transition-colors ${
                    direction === 'long'
                      ? 'bg-success text-white'
                      : 'bg-surface border border-border hover:bg-surface-hover'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Long
                </button>
                <button
                  onClick={() => setDirection('short')}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md font-medium transition-colors ${
                    direction === 'short'
                      ? 'bg-danger text-white'
                      : 'bg-surface border border-border hover:bg-surface-hover'
                  }`}
                >
                  <TrendingDown className="w-4 h-4" />
                  Short
                </button>
              </div>
            </div>

            {/* Order Type */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Order Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setOrderType('market')}
                  className={`py-2 px-3 rounded-md font-medium transition-colors ${
                    orderType === 'market'
                      ? 'bg-primary text-white'
                      : 'bg-surface border border-border hover:bg-surface-hover'
                  }`}
                >
                  Market
                </button>
                <button
                  onClick={() => setOrderType('limit')}
                  className={`py-2 px-3 rounded-md font-medium transition-colors ${
                    orderType === 'limit'
                      ? 'bg-primary text-white'
                      : 'bg-surface border border-border hover:bg-surface-hover'
                  }`}
                >
                  Limit
                </button>
              </div>
            </div>

            {/* Amount */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Amount (USDC)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Leverage */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Leverage: {leverage}x
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={leverage}
                onChange={(e) => setLeverage(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span>1x</span>
                <span>20x</span>
              </div>
            </div>

            {/* Submit Button */}
            <button className={`w-full py-3 rounded-md font-medium flex items-center justify-center gap-2 transition-colors ${
              direction === 'long'
                ? 'bg-success hover:bg-success/90 text-white'
                : 'bg-danger hover:bg-danger/90 text-white'
            }`}>
              <Zap className="w-4 h-4" />
              {direction === 'long' ? 'Buy' : 'Sell'} {selectedPair.split('/')[0]}
            </button>

            <p className="text-xs text-text-muted mt-3 text-center">
              This is a demo interface. Connect wallet to trade.
            </p>
          </div>
        </div>

        {/* Market Data & Chart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Price Ticker */}
          <div className="glass rounded-lg p-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {pairs.map(pair => {
                const data = marketData[pair as keyof typeof marketData];
                return (
                  <button
                    key={pair}
                    onClick={() => setSelectedPair(pair)}
                    className={`text-left p-3 rounded-md transition-colors ${
                      selectedPair === pair
                        ? 'bg-primary/10 border border-primary'
                        : 'bg-surface hover:bg-surface-hover border border-border'
                    }`}
                  >
                    <div className="font-mono text-sm font-medium">{pair}</div>
                    <div className="font-mono text-lg">${data.price.toLocaleString()}</div>
                    <div className={`text-sm ${
                      data.change >= 0 ? 'metric-positive' : 'metric-negative'
                    }`}>
                      {data.change > 0 ? '+' : ''}{data.change}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="glass rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{selectedPair} Chart</h3>
              <BarChart3 className="w-5 h-5 text-text-muted" />
            </div>
            
            <div className="h-64 bg-surface/50 rounded-lg flex items-center justify-center">
              <div className="text-center text-text-muted">
                <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>TradingView chart would be integrated here</p>
                <p className="text-sm">Real-time price data and technical analysis</p>
              </div>
            </div>
          </div>

          {/* Order Book Preview */}
          <div className="glass rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Order Book</h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-danger mb-2">Asks (Sell Orders)</h4>
                <div className="space-y-1">
                  {[
                    { price: 2458.90, size: 1.234 },
                    { price: 2458.50, size: 2.567 },
                    { price: 2458.20, size: 0.892 },
                  ].map((order, index) => (
                    <div key={index} className="flex justify-between text-sm font-mono">
                      <span className="text-danger">${order.price}</span>
                      <span className="text-text-muted">{order.size}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-success mb-2">Bids (Buy Orders)</h4>
                <div className="space-y-1">
                  {[
                    { price: 2456.80, size: 1.567 },
                    { price: 2456.50, size: 3.234 },
                    { price: 2456.20, size: 1.892 },
                  ].map((order, index) => (
                    <div key={index} className="flex justify-between text-sm font-mono">
                      <span className="text-success">${order.price}</span>
                      <span className="text-text-muted">{order.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
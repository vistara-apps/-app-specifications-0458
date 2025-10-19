import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Clock } from 'lucide-react';

export function Portfolio() {
  const positions = [
    {
      id: 1,
      trader: 'CryptoWhale',
      traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&auto=format',
      pair: 'ETH/USDC',
      direction: 'long',
      entryPrice: 2345.67,
      currentPrice: 2456.89,
      size: 850,
      pnl: 45.23,
      pnlPercent: 5.32,
      leverage: '5x',
      openedAt: '2h ago',
    },
    {
      id: 2,
      trader: 'AlphaTrader',
      traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face&auto=format',
      pair: 'BTC/USDC',
      direction: 'short',
      entryPrice: 43250.00,
      currentPrice: 42890.50,
      size: 1200,
      pnl: 12.87,
      pnlPercent: 1.08,
      leverage: '3x',
      openedAt: '4h ago',
    },
  ];

  const copyRelationships = [
    {
      trader: 'CryptoWhale',
      traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&auto=format',
      allocation: 15,
      totalPnl: 234.56,
      totalPnlPercent: 12.4,
      activeTrades: 2,
      status: 'active',
    },
    {
      trader: 'AlphaTrader',
      traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face&auto=format',
      allocation: 10,
      totalPnl: -45.23,
      totalPnlPercent: -3.2,
      activeTrades: 1,
      status: 'active',
    },
    {
      trader: 'ProTrader',
      traderAvatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=32&h=32&fit=crop&crop=face&auto=format',
      allocation: 20,
      totalPnl: 89.45,
      totalPnlPercent: 7.8,
      activeTrades: 0,
      status: 'paused',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Portfolio</h1>
        <p className="text-text-muted">
          Monitor your copy trading positions and relationships
        </p>
      </div>

      {/* Active Positions */}
      <div className="glass rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-1">Active Positions</h2>
            <p className="text-text-muted">Currently open trades from copied traders</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-text-muted">Total:</span>
            <span className="metric-positive font-semibold">+$58.10</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-text-muted border-b border-border">
                <th className="pb-3">Trader</th>
                <th className="pb-3">Pair</th>
                <th className="pb-3">Direction</th>
                <th className="pb-3">Entry</th>
                <th className="pb-3">Current</th>
                <th className="pb-3">Size</th>
                <th className="pb-3">PnL</th>
                <th className="pb-3">Opened</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((position, index) => (
                <motion.tr
                  key={position.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-border/50 hover:bg-surface-hover/30 transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={position.traderAvatar}
                        alt={position.trader}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="font-medium text-sm">{position.trader}</span>
                    </div>
                  </td>
                  <td className="py-4 font-mono text-sm">{position.pair}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-1">
                      {position.direction === 'long' ? (
                        <TrendingUp className="w-4 h-4 metric-positive" />
                      ) : (
                        <TrendingDown className="w-4 h-4 metric-negative" />
                      )}
                      <span className={`text-sm font-medium ${
                        position.direction === 'long' ? 'metric-positive' : 'metric-negative'
                      }`}>
                        {position.direction.toUpperCase()} {position.leverage}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 font-mono text-sm">${position.entryPrice.toLocaleString()}</td>
                  <td className="py-4 font-mono text-sm">${position.currentPrice.toLocaleString()}</td>
                  <td className="py-4 font-mono text-sm">${position.size}</td>
                  <td className="py-4">
                    <div>
                      <span className={`font-mono text-sm ${
                        position.pnl >= 0 ? 'metric-positive' : 'metric-negative'
                      }`}>
                        ${position.pnl.toFixed(2)}
                      </span>
                      <span className={`block text-xs ${
                        position.pnlPercent >= 0 ? 'metric-positive' : 'metric-negative'
                      }`}>
                        ({position.pnlPercent > 0 ? '+' : ''}{position.pnlPercent}%)
                      </span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-text-muted">{position.openedAt}</td>
                  <td className="py-4">
                    <button className="btn-danger text-xs px-2 py-1">
                      Close
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Copy Relationships */}
      <div className="glass rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-1">Copy Relationships</h2>
            <p className="text-text-muted">Manage your active copy trading setups</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {copyRelationships.map((relationship, index) => (
            <motion.div
              key={relationship.trader}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-lg p-4 glass-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={relationship.traderAvatar}
                    alt={relationship.trader}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium">{relationship.trader}</p>
                    <p className="text-sm text-text-muted">{relationship.allocation}% allocation</p>
                  </div>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  relationship.status === 'active' 
                    ? 'bg-success/20 text-success' 
                    : 'bg-warning/20 text-warning'
                }`}>
                  {relationship.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-muted">Total PnL</span>
                  <div className="text-right">
                    <span className={`font-mono text-sm ${
                      relationship.totalPnl >= 0 ? 'metric-positive' : 'metric-negative'
                    }`}>
                      ${relationship.totalPnl.toFixed(2)}
                    </span>
                    <span className={`block text-xs ${
                      relationship.totalPnlPercent >= 0 ? 'metric-positive' : 'metric-negative'
                    }`}>
                      ({relationship.totalPnlPercent > 0 ? '+' : ''}{relationship.totalPnlPercent}%)
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-muted">Active Trades</span>
                  <span className="font-mono text-sm">{relationship.activeTrades}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                <button className="flex-1 btn-secondary text-xs py-1.5">
                  Settings
                </button>
                <button className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-colors ${
                  relationship.status === 'active'
                    ? 'btn-danger'
                    : 'btn-primary'
                }`}>
                  {relationship.status === 'active' ? 'Pause' : 'Resume'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
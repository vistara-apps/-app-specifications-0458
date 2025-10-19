import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { mockRecentTrades } from '../data/mockData';

export function RecentTrades() {
  return (
    <div className="glass rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">Recent Trades</h2>
          <p className="text-text-muted">Your latest copy trading activity</p>
        </div>
        <Clock className="w-5 h-5 text-text-muted" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-text-muted border-b border-border">
              <th className="pb-3">Trader</th>
              <th className="pb-3">Pair</th>
              <th className="pb-3">Direction</th>
              <th className="pb-3">Size</th>
              <th className="pb-3">PnL</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockRecentTrades.map((trade, index) => (
              <motion.tr
                key={trade.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border/50 hover:bg-surface-hover/30 transition-colors"
              >
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={trade.traderAvatar}
                      alt={trade.traderName}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="font-medium text-sm">{trade.traderName}</span>
                  </div>
                </td>
                <td className="py-4 font-mono text-sm">{trade.pair}</td>
                <td className="py-4">
                  <div className="flex items-center gap-1">
                    {trade.direction === 'long' ? (
                      <ArrowUpRight className="w-4 h-4 metric-positive" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 metric-negative" />
                    )}
                    <span className={`text-sm font-medium ${
                      trade.direction === 'long' ? 'metric-positive' : 'metric-negative'
                    }`}>
                      {trade.direction.toUpperCase()}
                    </span>
                  </div>
                </td>
                <td className="py-4 font-mono text-sm">${trade.positionSize.toLocaleString()}</td>
                <td className="py-4">
                  <span className={`font-mono text-sm ${
                    trade.pnl >= 0 ? 'metric-positive' : 'metric-negative'
                  }`}>
                    ${trade.pnl.toFixed(2)}
                  </span>
                </td>
                <td className="py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    trade.status === 'open' 
                      ? 'bg-warning/20 text-warning' 
                      : trade.pnl >= 0
                      ? 'bg-success/20 text-success'
                      : 'bg-danger/20 text-danger'
                  }`}>
                    {trade.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
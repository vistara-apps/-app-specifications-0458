import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star } from 'lucide-react';
import { mockTopTraders } from '../data/mockData';

interface TopTradersProps {
  onSelectTrader: (trader: any) => void;
}

export function TopTraders({ onSelectTrader }: TopTradersProps) {
  return (
    <div className="glass rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">Top Traders</h2>
          <p className="text-text-muted">This week's best performers</p>
        </div>
        <TrendingUp className="w-5 h-5 text-primary" />
      </div>

      <div className="space-y-3">
        {mockTopTraders.slice(0, 5).map((trader, index) => (
          <motion.button
            key={trader.address}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectTrader(trader)}
            className="w-full flex items-center gap-3 p-3 rounded-md glass-hover text-left transition-all duration-200 hover:scale-105"
          >
            <div className="flex-shrink-0">
              <img
                src={trader.avatarUrl}
                alt={trader.displayName}
                className="w-10 h-10 rounded-full"
              />
              {trader.trustScore > 85 && (
                <Star className="w-3 h-3 text-warning absolute -mt-2 ml-7" fill="currentColor" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-medium truncate">{trader.displayName}</p>
                <span className="text-sm metric-positive">
                  +{trader.winRate30d}%
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-text-muted">
                <span>{trader.copierCount} copiers</span>
                <span>Trust: {trader.trustScore}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <button className="w-full mt-4 btn-secondary">
        View All Traders
      </button>
    </div>
  );
}
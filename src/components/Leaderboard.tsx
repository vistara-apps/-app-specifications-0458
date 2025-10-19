import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, Star, TrendingUp } from 'lucide-react';
import { mockTopTraders } from '../data/mockData';

interface LeaderboardProps {
  onSelectTrader: (trader: any) => void;
}

const timeframes = ['7D', '30D', '90D', '180D'];
const sortOptions = [
  { value: 'pnl', label: 'PnL' },
  { value: 'sharpe', label: 'Sharpe Ratio' },
  { value: 'winRate', label: 'Win Rate' },
  { value: 'trustScore', label: 'Trust Score' },
];

export function Leaderboard({ onSelectTrader }: LeaderboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTimeframe, setActiveTimeframe] = useState('30D');
  const [sortBy, setSortBy] = useState('pnl');
  const [showFilters, setShowFilters] = useState(false);

  const filteredTraders = mockTopTraders.filter(trader =>
    trader.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trader.bio.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Trader Leaderboard</h1>
        <p className="text-text-muted">
          Discover and copy the best verified traders on-chain
        </p>
      </div>

      {/* Filters */}
      <div className="glass rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search traders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  Sort by {option.label}
                </option>
              ))}
            </select>

            <div className="flex bg-surface rounded-md border border-border">
              {timeframes.map((timeframe) => (
                <button
                  key={timeframe}
                  onClick={() => setActiveTimeframe(timeframe)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    activeTimeframe === timeframe
                      ? 'bg-primary text-white rounded-md'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  {timeframe}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-3 py-2 bg-surface border border-border rounded-md text-sm hover:bg-surface-hover transition-colors"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-sm font-medium mb-2">Min Trust Score</label>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="70"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Min Trades</label>
              <input
                type="number"
                placeholder="50"
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Max Drawdown</label>
              <input
                type="number"
                placeholder="20"
                className="w-full px-3 py-2 bg-surface border border-border rounded-md text-sm"
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Trader List */}
      <div className="glass rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface/50">
              <tr className="text-left text-sm text-text-muted">
                <th className="p-4">Rank</th>
                <th className="p-4">Trader</th>
                <th className="p-4">PnL (30d)</th>
                <th className="p-4">Win Rate</th>
                <th className="p-4">Sharpe</th>
                <th className="p-4">Drawdown</th>
                <th className="p-4">Trust Score</th>
                <th className="p-4">Copiers</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTraders.map((trader, index) => (
                <motion.tr
                  key={trader.address}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border/50 hover:bg-surface-hover/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm">#{index + 1}</span>
                      {index < 3 && <TrendingUp className="w-4 h-4 text-warning" />}
                    </div>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => onSelectTrader(trader)}
                      className="flex items-center gap-3 text-left hover:text-primary transition-colors"
                    >
                      <div className="relative">
                        <img
                          src={trader.avatarUrl}
                          alt={trader.displayName}
                          className="w-10 h-10 rounded-full"
                        />
                        {trader.trustScore > 85 && (
                          <Star className="w-3 h-3 text-warning absolute -top-1 -right-1" fill="currentColor" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{trader.displayName}</p>
                        <p className="text-sm text-text-muted truncate max-w-32">
                          {trader.bio}
                        </p>
                      </div>
                    </button>
                  </td>
                  <td className="p-4">
                    <span className="metric-positive font-mono">
                      +{trader.totalPnL.toLocaleString()}%
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-mono">{trader.winRate30d}%</span>
                  </td>
                  <td className="p-4">
                    <span className="font-mono">{trader.sharpeRatio}</span>
                  </td>
                  <td className="p-4">
                    <span className="metric-negative font-mono">
                      -{trader.maxDrawdown}%
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono">{trader.trustScore}</span>
                      <div className="w-12 bg-surface rounded-full h-2">
                        <div
                          className="h-2 bg-primary rounded-full transition-all"
                          style={{ width: `${trader.trustScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono">{trader.copierCount}</span>
                  </td>
                  <td className="p-4">
                    <button className="btn-primary text-sm px-3 py-1.5">
                      Copy
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
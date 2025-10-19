import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { PerformanceChart } from './PerformanceChart';
import { TopTraders } from './TopTraders';
import { RecentTrades } from './RecentTrades';
import { mockUserStats } from '../data/mockData';

interface DashboardProps {
  onViewTrader: (trader: any) => void;
}

export function Dashboard({ onViewTrader }: DashboardProps) {
  const stats = [
    {
      label: 'Total PnL',
      value: `$${mockUserStats.totalPnL.toLocaleString()}`,
      change: '+12.5%',
      positive: true,
      icon: DollarSign,
    },
    {
      label: 'Active Copies',
      value: mockUserStats.activeCopies.toString(),
      change: '+2',
      positive: true,
      icon: Users,
    },
    {
      label: 'Win Rate',
      value: `${mockUserStats.winRate}%`,
      change: '+3.2%',
      positive: true,
      icon: TrendingUp,
    },
    {
      label: 'Max Drawdown',
      value: `${mockUserStats.maxDrawdown}%`,
      change: '-1.1%',
      positive: true,
      icon: TrendingDown,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Dashboard</h1>
        <p className="text-text-muted">
          Track your copy trading performance and manage positions
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-lg p-6 glass-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-5 h-5 text-text-muted" />
                <span className={`text-sm ${stat.positive ? 'metric-positive' : 'metric-negative'}`}>
                  {stat.change}
                </span>
              </div>
              <div>
                <p className="text-2xl font-semibold mb-1">{stat.value}</p>
                <p className="text-sm text-text-muted">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <TopTraders onSelectTrader={onViewTrader} />
        </div>
      </div>

      <RecentTrades />
    </div>
  );
}
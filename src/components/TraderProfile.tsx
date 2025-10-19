import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Shield,
  BarChart3,
  Copy,
  ExternalLink
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, BarChart, Bar } from 'recharts';
import { CopyTradeModal } from './CopyTradeModal';

interface TraderProfileProps {
  trader: any;
  onBack: () => void;
}

export function TraderProfile({ trader, onBack }: TraderProfileProps) {
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock performance data for this trader
  const performanceData = [
    { date: 'Jan', value: 1000 },
    { date: 'Feb', value: 1250 },
    { date: 'Mar', value: 1180 },
    { date: 'Apr', value: 1420 },
    { date: 'May', value: 1680 },
    { date: 'Jun', value: 1950 },
  ];

  const winLossData = [
    { month: 'Jan', wins: 15, losses: 5 },
    { month: 'Feb', wins: 18, losses: 7 },
    { month: 'Mar', wins: 22, losses: 8 },
    { month: 'Apr', wins: 20, losses: 6 },
    { month: 'May', wins: 25, losses: 9 },
    { month: 'Jun', wins: 28, losses: 7 },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trades', label: 'Recent Trades', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-surface-hover rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-semibold">Trader Profile</h1>
      </div>

      {/* Trader Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-lg p-6"
      >
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={trader.avatarUrl}
                alt={trader.displayName}
                className="w-20 h-20 rounded-full"
              />
              {trader.trustScore > 85 && (
                <Star className="w-5 h-5 text-warning absolute -top-1 -right-1" fill="currentColor" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-semibold">{trader.displayName}</h2>
                <button className="text-text-muted hover:text-text">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <p className="text-text-muted mb-2">{trader.bio}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {trader.copierCount} copiers
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Trust Score: {trader.trustScore}
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold metric-positive">
                +{trader.totalPnL}%
              </p>
              <p className="text-sm text-text-muted">Total PnL</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold">{trader.winRate30d}%</p>
              <p className="text-sm text-text-muted">Win Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold">{trader.sharpeRatio}</p>
              <p className="text-sm text-text-muted">Sharpe Ratio</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold metric-negative">
                -{trader.maxDrawdown}%
              </p>
              <p className="text-sm text-text-muted">Max Drawdown</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => setShowCopyModal(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy Trader
            </button>
            <button className="btn-secondary text-sm">
              Follow on Farcaster
            </button>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="glass rounded-lg">
        <div className="flex border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Performance Chart */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Equity Curve</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <XAxis 
                        dataKey="date" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--text-muted))', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--text-muted))', fontSize: 12 }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--surface))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--text))',
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Win/Loss Distribution */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Win/Loss Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={winLossData}>
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--text-muted))', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--text-muted))', fontSize: 12 }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--surface))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--text))',
                        }}
                      />
                      <Bar dataKey="wins" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="losses" fill="hsl(var(--danger))" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'trades' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Recent Trades</h3>
              <div className="text-center text-text-muted py-8">
                Recent trades data would be displayed here
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Trust Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Position Sizing Consistency</span>
                    <span className="text-primary">✓ Excellent</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Win Streak Analysis</span>
                    <span className="text-warning">⚠ Review</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Wash Trade Detection</span>
                    <span className="text-primary">✓ Clean</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Risk Management</span>
                    <span className="text-primary">✓ Strong</span>
                  </div>
                </div>
                <div className="text-center text-text-muted py-8">
                  Detailed analytics charts would be displayed here
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showCopyModal && (
        <CopyTradeModal
          trader={trader}
          onClose={() => setShowCopyModal(false)}
        />
      )}
    </div>
  );
}
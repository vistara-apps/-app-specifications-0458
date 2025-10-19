import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Settings, Save } from 'lucide-react';

export function RiskSettings() {
  const [globalSettings, setGlobalSettings] = useState({
    maxDailyLoss: 10,
    maxDrawdown: 15,
    maxLeverage: 10,
    autoStopLoss: 20,
    maxCopiers: 5,
    maxAllocationPerTrade: 20,
  });

  const [notifications, setNotifications] = useState({
    tradeAlerts: true,
    riskAlerts: true,
    performanceUpdates: true,
    weeklyReports: true,
  });

  const handleGlobalSettingChange = (key: string, value: number) => {
    setGlobalSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold mb-2">Risk Settings</h1>
        <p className="text-text-muted">
          Configure your global risk management and safety parameters
        </p>
      </div>

      {/* Global Risk Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-lg p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">Global Risk Parameters</h2>
            <p className="text-text-muted">These settings apply to all your copy trading relationships</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Max Daily Loss: {globalSettings.maxDailyLoss}%
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={globalSettings.maxDailyLoss}
                onChange={(e) => handleGlobalSettingChange('maxDailyLoss', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Automatically pause all copying if you lose more than this in 24 hours
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Max Account Drawdown: {globalSettings.maxDrawdown}%
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={globalSettings.maxDrawdown}
                onChange={(e) => handleGlobalSettingChange('maxDrawdown', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Emergency stop if your total account drops this much from peak
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Max Leverage: {globalSettings.maxLeverage}x
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={globalSettings.maxLeverage}
                onChange={(e) => handleGlobalSettingChange('maxLeverage', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Never copy trades with leverage higher than this
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Auto Stop-Loss: {globalSettings.autoStopLoss}%
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={globalSettings.autoStopLoss}
                onChange={(e) => handleGlobalSettingChange('autoStopLoss', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Automatically close individual positions at this loss level
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Max Copiers: {globalSettings.maxCopiers}
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={globalSettings.maxCopiers}
                onChange={(e) => handleGlobalSettingChange('maxCopiers', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Maximum number of traders you can copy simultaneously
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Max Allocation per Trade: {globalSettings.maxAllocationPerTrade}%
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={globalSettings.maxAllocationPerTrade}
                onChange={(e) => handleGlobalSettingChange('maxAllocationPerTrade', Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-xs text-text-muted mt-1">
                Maximum percentage of your capital per individual trade
              </p>
            </div>
          </div>
        </div>

        {/* Risk Warning */}
        <div className="mt-6 bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-warning mb-1">Risk Management Active</p>
              <p className="text-xs text-warning/80">
                These safety measures help protect your capital, but copy trading still involves significant risk. 
                Only invest what you can afford to lose.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-lg p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-6 h-6 text-primary" />
          <div>
            <h2 className="text-xl font-semibold">Notification Preferences</h2>
            <p className="text-text-muted">Control when and how you receive alerts</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
              <div>
                <p className="font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </p>
                <p className="text-sm text-text-muted">
                  {key === 'tradeAlerts' && 'Real-time notifications when traders you copy open/close positions'}
                  {key === 'riskAlerts' && 'Warnings when risk limits are approached or breached'}
                  {key === 'performanceUpdates' && 'Daily summaries of your copy trading performance'}
                  {key === 'weeklyReports' && 'Weekly analysis of your portfolio and top performers'}
                </p>
              </div>
              <button
                onClick={() => handleNotificationChange(key, !value)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  value ? 'bg-primary' : 'bg-surface border border-border'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Emergency Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold mb-4">Emergency Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-danger flex items-center justify-center gap-2 py-3">
            <AlertTriangle className="w-4 h-4" />
            Close All Positions
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 py-3">
            <Shield className="w-4 h-4" />
            Pause All Copying
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 py-3">
            <Settings className="w-4 h-4" />
            Reset to Defaults
          </button>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex justify-end"
      >
        <button className="btn-primary flex items-center gap-2 px-6 py-3">
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </motion.div>
    </div>
  );
}
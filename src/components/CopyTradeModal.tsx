import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, AlertTriangle, Settings } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface CopyTradeModalProps {
  trader: any;
  onClose: () => void;
}

export function CopyTradeModal({ trader, onClose }: CopyTradeModalProps) {
  const [allocationPercent, setAllocationPercent] = useState(10);
  const [maxLeverage, setMaxLeverage] = useState(5);
  const [stopLoss, setStopLoss] = useState(15);
  const [riskPreset, setRiskPreset] = useState('balanced');
  const [copying, setCopying] = useState(false);
  
  const { createSession } = usePaymentContext();

  const riskPresets = {
    conservative: { allocation: 5, leverage: 3, stopLoss: 10 },
    balanced: { allocation: 10, leverage: 5, stopLoss: 15 },
    aggressive: { allocation:25, leverage: 10, stopLoss: 20 },
  };

  const handlePresetChange = (preset: string) => {
    setRiskPreset(preset);
    const settings = riskPresets[preset as keyof typeof riskPresets];
    setAllocationPercent(settings.allocation);
    setMaxLeverage(settings.leverage);
    setStopLoss(settings.stopLoss);
  };

  const handleStartCopying = async () => {
    setCopying(true);
    try {
      await createSession();
      // Simulate copy setup
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Successfully started copying this trader!');
      onClose();
    } catch (error) {
      alert('Failed to start copying. Please try again.');
    } finally {
      setCopying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="glass rounded-lg w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src={trader.avatarUrl}
              alt={trader.displayName}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="text-lg font-semibold">Copy {trader.displayName}</h2>
              <p className="text-sm text-text-muted">Set your risk parameters</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Risk Presets */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Risk Preset</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(riskPresets).map(([preset, settings]) => (
              <button
                key={preset}
                onClick={() => handlePresetChange(preset)}
                className={`p-3 rounded-md border text-center transition-colors ${
                  riskPreset === preset
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover'
                }`}
              >
                <div className="font-medium text-sm capitalize">{preset}</div>
                <div className="text-xs text-text-muted mt-1">
                  {settings.allocation}% • {settings.leverage}x • -{settings.stopLoss}%
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Settings */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Allocation per Trade: {allocationPercent}%
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={allocationPercent}
              onChange={(e) => setAllocationPercent(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>1%</span>
              <span>50%</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Max Leverage: {maxLeverage}x
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={maxLeverage}
              onChange={(e) => setMaxLeverage(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>1x</span>
              <span>20x</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Auto-Stop if Trader Hits: -{stopLoss}%
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={stopLoss}
              onChange={(e) => setStopLoss(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>-5%</span>
              <span>-50%</span>
            </div>
          </div>
        </div>

        {/* Risk Warning */}
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-warning mb-1">Risk Warning</p>
              <p className="text-xs text-warning/80">
                Copy trading involves significant risk. You may lose {allocationPercent}% of your capital per trade.
                Only invest what you can afford to lose.
              </p>
            </div>
          </div>
        </div>

        {/* Performance Fee */}
        <div className="bg-surface/50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Performance Fee</p>
              <p className="text-xs text-text-muted">Only charged on profitable trades</p>
            </div>
            <span className="text-lg font-semibold">0.3%</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary"
            disabled={copying}
          >
            Cancel
          </button>
          <button
            onClick={handleStartCopying}
            disabled={copying}
            className="flex-1 btn-primary flex items-center justify-center gap-2"
          >
            {copying ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Setting up...
              </>
            ) : (
              <>
                <Settings className="w-4 h-4" />
                Start Copying
              </>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
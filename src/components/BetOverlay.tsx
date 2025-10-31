import { X } from 'lucide-react';
import { useState } from 'react';
import { Reel, Profile } from '../lib/supabase';

type BetOverlayProps = {
  reel: Reel;
  profile: Profile;
  onClose: () => void;
  onPlaceBet: (amount: number) => void;
};

export default function BetOverlay({
  reel,
  profile,
  onClose,
  onPlaceBet,
}: BetOverlayProps) {
  const [stakeAmount, setStakeAmount] = useState<number>(10);
  const presetAmounts = [5, 10, 20, 50, 100];

  const potentialReturn = (stakeAmount * reel.odds).toFixed(2);
  const profit = (parseFloat(potentialReturn) - stakeAmount).toFixed(2);

  const handlePlaceBet = () => {
    if (stakeAmount > 0 && stakeAmount <= profile.wallet_balance) {
      onPlaceBet(stakeAmount);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-gradient-to-b from-gray-900 to-black rounded-t-3xl p-6 space-y-6 animate-slide-up">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">Place Your Bet</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="space-y-3 p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Event</span>
            <span className="text-white font-medium text-right">{reel.event_title}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Market</span>
            <span className="text-white font-medium">{reel.betting_market}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Odds</span>
            <span className="text-emerald-400 font-bold text-lg">{reel.odds.toFixed(2)}</span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm text-gray-400 font-medium">Stake Amount</label>
          <div className="flex gap-2">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setStakeAmount(amount)}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                  stakeAmount === amount
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">
              $
            </span>
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(parseFloat(e.target.value) || 0)}
              className="w-full pl-10 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white text-2xl font-bold focus:outline-none focus:border-emerald-500 transition-colors"
              min="0"
              max={profile.wallet_balance}
              step="0.01"
            />
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Available Balance</span>
            <span className="text-white font-medium">${profile.wallet_balance.toFixed(2)}</span>
          </div>
        </div>

        <div className="space-y-3 p-4 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-2xl border border-emerald-500/30">
          <div className="flex justify-between">
            <span className="text-emerald-100">Potential Return</span>
            <span className="text-white font-bold text-xl">${potentialReturn}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-100">Profit</span>
            <span className="text-emerald-400 font-bold text-xl">+${profit}</span>
          </div>
        </div>

        <button
          onClick={handlePlaceBet}
          disabled={stakeAmount <= 0 || stakeAmount > profile.wallet_balance}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
        >
          {stakeAmount > profile.wallet_balance
            ? 'Insufficient Balance'
            : 'Confirm Bet'}
        </button>
      </div>
    </div>
  );
}

import { Search, Bell, Wallet } from 'lucide-react';
import { Profile } from '../lib/supabase';

type TopNavProps = {
  profile: Profile | null;
  unreadCount: number;
  onSearchClick: () => void;
  onNotificationsClick: () => void;
  onWalletClick: () => void;
};

export default function TopNav({
  profile,
  unreadCount,
  onSearchClick,
  onNotificationsClick,
  onWalletClick,
}: TopNavProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 via-black/70 to-transparent backdrop-blur-sm">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-white">
            <span className="text-emerald-400">Quick</span>Picks
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onSearchClick}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Search"
          >
            <Search className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={onNotificationsClick}
            className="p-2 rounded-full hover:bg-white/10 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-6 h-6 text-white" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={onWalletClick}
            className="flex items-center gap-2 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full transition-colors"
            aria-label="Wallet"
          >
            <Wallet className="w-5 h-5 text-white" />
            <span className="text-white font-bold">
              ${profile?.wallet_balance?.toFixed(2) || '0.00'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

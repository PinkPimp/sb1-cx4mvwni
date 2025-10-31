import { useState, useEffect } from 'react';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import ReelFeed from './components/ReelFeed';
import { supabase, Profile } from './lib/supabase';

function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'betslip' | 'activity' | 'profile'>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      const demoProfile: Profile = {
        id: 'a0000000-0000-0000-0000-000000000001',
        username: 'sportsfan',
        avatar_url: '',
        wallet_balance: 500.00,
        bio: 'Love betting on sports!',
        total_bets: 45,
        total_wins: 28,
        win_rate: 62.22,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      setProfile(demoProfile);
      loadNotifications(demoProfile.id);
    } catch (err) {
      console.error('Error initializing app:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadNotifications = async (userId: string) => {
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .eq('is_read', false);

    if (data) {
      setUnreadCount(data.length);
    }
  };

  const handleUpdateProfile = () => {
    if (profile) {
      initializeApp();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <span className="text-4xl font-bold text-emerald-400">Quick</span>
            <span className="text-4xl font-bold text-white">Picks</span>
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-500 mx-auto" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Welcome to QuickPicks</h1>
          <p className="text-gray-400 mb-6">Please sign in to continue</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen overflow-hidden bg-black">
      <TopNav
        profile={profile}
        unreadCount={unreadCount}
        onSearchClick={() => console.log('Search clicked')}
        onNotificationsClick={() => console.log('Notifications clicked')}
        onWalletClick={() => console.log('Wallet clicked')}
      />

      {activeTab === 'home' && (
        <ReelFeed profile={profile} onUpdateProfile={handleUpdateProfile} />
      )}

      {activeTab === 'explore' && (
        <div className="h-screen flex items-center justify-center text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Explore</h2>
            <p className="text-gray-400">Discover trending bets and sports</p>
          </div>
        </div>
      )}

      {activeTab === 'betslip' && (
        <div className="h-screen flex items-center justify-center text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Bet Slip</h2>
            <p className="text-gray-400">Your active bets appear here</p>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="h-screen flex items-center justify-center text-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Activity</h2>
            <p className="text-gray-400">Friend updates and bet results</p>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="h-screen flex items-center justify-center text-white">
          <div className="text-center space-y-4 p-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-4xl font-bold">
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-bold">@{profile.username}</h2>
            <div className="flex justify-center gap-6 text-sm">
              <div>
                <div className="text-2xl font-bold text-emerald-400">{profile.total_bets}</div>
                <div className="text-gray-400">Total Bets</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400">{profile.total_wins}</div>
                <div className="text-gray-400">Wins</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400">{profile.win_rate}%</div>
                <div className="text-gray-400">Win Rate</div>
              </div>
            </div>
            <div className="pt-4">
              <div className="text-gray-400 mb-2">Wallet Balance</div>
              <div className="text-3xl font-bold text-white">${profile.wallet_balance.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;

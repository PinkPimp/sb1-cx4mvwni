import { useState, useRef, useEffect } from 'react';
import ReelCard from './ReelCard';
import BetOverlay from './BetOverlay';
import SocialBanner from './SocialBanner';
import { Reel, Profile, supabase } from '../lib/supabase';
import { RefreshCw } from 'lucide-react';

type ReelFeedProps = {
  profile: Profile;
  onUpdateProfile: () => void;
};

export default function ReelFeed({ profile, onUpdateProfile }: ReelFeedProps) {
  const [reels, setReels] = useState<Reel[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showBetOverlay, setShowBetOverlay] = useState(false);
  const [socialBanner, setSocialBanner] = useState<{
    message: string;
    type: 'win' | 'repost' | 'trending';
  } | null>(null);
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [userReposts, setUserReposts] = useState<Set<string>>(new Set());
  const [userFollows, setUserFollows] = useState<Set<string>>(new Set());

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const pullStartY = useRef(0);
  const isPulling = useRef(false);

  useEffect(() => {
    loadReels();
    loadUserInteractions();
  }, []);

  const loadReels = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('reels')
        .select('*, profiles(*)')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Error loading reels:', error);
      } else if (data) {
        console.log('Loaded reels:', data.length);
        setReels(data as Reel[]);
      }
    } catch (err) {
      console.error('Exception loading reels:', err);
    }
    setIsLoading(false);
  };

  const loadUserInteractions = async () => {
    if (!profile) return;

    const [likesData, repostsData, followsData] = await Promise.all([
      supabase.from('likes').select('reel_id').eq('user_id', profile.id),
      supabase.from('reposts').select('reel_id').eq('user_id', profile.id),
      supabase.from('follows').select('following_id').eq('follower_id', profile.id),
    ]);

    if (likesData.data) {
      setUserLikes(new Set(likesData.data.map((l) => l.reel_id)));
    }
    if (repostsData.data) {
      setUserReposts(new Set(repostsData.data.map((r) => r.reel_id)));
    }
    if (followsData.data) {
      setUserFollows(new Set(followsData.data.map((f) => f.following_id)));
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadReels();
    await loadUserInteractions();
    setIsRefreshing(false);
    setSocialBanner({ message: 'Feed refreshed with latest bets!', type: 'trending' });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    if (containerRef.current?.scrollTop === 0) {
      pullStartY.current = e.touches[0].clientY;
      isPulling.current = true;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isPulling.current && containerRef.current?.scrollTop === 0) {
      const pullDistance = e.touches[0].clientY - pullStartY.current;
      if (pullDistance > 100 && !isRefreshing) {
        handleRefresh();
        isPulling.current = false;
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < reels.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    }

    isPulling.current = false;
  };

  const handleLike = async (reel: Reel) => {
    const isLiked = userLikes.has(reel.id);

    if (isLiked) {
      await supabase.from('likes').delete().match({ user_id: profile.id, reel_id: reel.id });
      setUserLikes((prev) => {
        const newSet = new Set(prev);
        newSet.delete(reel.id);
        return newSet;
      });
      setReels((prev) =>
        prev.map((r) =>
          r.id === reel.id ? { ...r, likes_count: r.likes_count - 1 } : r
        )
      );
    } else {
      await supabase.from('likes').insert({ user_id: profile.id, reel_id: reel.id });
      setUserLikes((prev) => new Set(prev).add(reel.id));
      setReels((prev) =>
        prev.map((r) =>
          r.id === reel.id ? { ...r, likes_count: r.likes_count + 1 } : r
        )
      );
    }
  };

  const handleRepost = async (reel: Reel) => {
    const isReposted = userReposts.has(reel.id);

    if (isReposted) {
      await supabase.from('reposts').delete().match({ user_id: profile.id, reel_id: reel.id });
      setUserReposts((prev) => {
        const newSet = new Set(prev);
        newSet.delete(reel.id);
        return newSet;
      });
      setReels((prev) =>
        prev.map((r) =>
          r.id === reel.id ? { ...r, reposts_count: r.reposts_count - 1 } : r
        )
      );
    } else {
      await supabase.from('reposts').insert({ user_id: profile.id, reel_id: reel.id });
      setUserReposts((prev) => new Set(prev).add(reel.id));
      setReels((prev) =>
        prev.map((r) =>
          r.id === reel.id ? { ...r, reposts_count: r.reposts_count + 1 } : r
        )
      );
      setSocialBanner({ message: 'Bet reposted to your profile!', type: 'repost' });
    }
  };

  const handleFollow = async (creatorId: string) => {
    const isFollowing = userFollows.has(creatorId);

    if (isFollowing) {
      await supabase.from('follows').delete().match({ follower_id: profile.id, following_id: creatorId });
      setUserFollows((prev) => {
        const newSet = new Set(prev);
        newSet.delete(creatorId);
        return newSet;
      });
    } else {
      await supabase.from('follows').insert({ follower_id: profile.id, following_id: creatorId });
      setUserFollows((prev) => new Set(prev).add(creatorId));
    }
  };

  const handlePlaceBet = async (amount: number) => {
    const currentReel = reels[currentIndex];
    const potentialReturn = amount * currentReel.odds;

    const { error } = await supabase.from('bets').insert({
      user_id: profile.id,
      reel_id: currentReel.id,
      stake_amount: amount,
      odds: currentReel.odds,
      potential_return: potentialReturn,
      status: 'pending',
    });

    if (!error) {
      await supabase
        .from('profiles')
        .update({
          wallet_balance: profile.wallet_balance - amount,
          total_bets: profile.total_bets + 1,
        })
        .eq('id', profile.id);

      setShowBetOverlay(false);
      setSocialBanner({
        message: `Bet placed! $${amount} on ${currentReel.event_title}`,
        type: 'win',
      });
      onUpdateProfile();
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-emerald-500" />
      </div>
    );
  }

  if (reels.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-black text-white p-6">
        <RefreshCw className="w-16 h-16 mb-4 text-gray-500" />
        <h2 className="text-2xl font-bold mb-2">No Reels Available</h2>
        <p className="text-gray-400 text-center mb-6">
          Check back later for exciting betting opportunities!
        </p>
        <button
          onClick={handleRefresh}
          className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-full font-bold transition-colors"
        >
          Refresh Feed
        </button>
      </div>
    );
  }

  const currentReel = reels[currentIndex];

  return (
    <>
      <div
        ref={containerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {isRefreshing && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-40 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full flex items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin" />
            <span className="font-medium">Refreshing...</span>
          </div>
        )}

        {reels.map((reel, index) => (
          <div key={reel.id} style={{ display: index === currentIndex ? 'block' : 'none' }}>
            <ReelCard
              reel={reel}
              isLiked={userLikes.has(reel.id)}
              isReposted={userReposts.has(reel.id)}
              isFollowing={userFollows.has(reel.creator_id)}
              onLike={() => handleLike(reel)}
              onComment={() => {}}
              onRepost={() => handleRepost(reel)}
              onShare={() => {}}
              onBetNow={() => setShowBetOverlay(true)}
              onFollow={() => handleFollow(reel.creator_id)}
              onProfileClick={() => {}}
            />
          </div>
        ))}
      </div>

      {showBetOverlay && currentReel && (
        <BetOverlay
          reel={currentReel}
          profile={profile}
          onClose={() => setShowBetOverlay(false)}
          onPlaceBet={handlePlaceBet}
        />
      )}

      {socialBanner && (
        <SocialBanner message={socialBanner.message} type={socialBanner.type} />
      )}
    </>
  );
}

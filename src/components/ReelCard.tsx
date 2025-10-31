import { Heart, MessageCircle, Repeat2, Share2, Clock, TrendingUp } from 'lucide-react';
import { Reel } from '../lib/supabase';
import { formatDistanceToNow } from '../utils/dateUtils';

type ReelCardProps = {
  reel: Reel;
  isLiked: boolean;
  isReposted: boolean;
  isFollowing: boolean;
  onLike: () => void;
  onComment: () => void;
  onRepost: () => void;
  onShare: () => void;
  onBetNow: () => void;
  onFollow: () => void;
  onProfileClick: () => void;
};

export default function ReelCard({
  reel,
  isLiked,
  isReposted,
  isFollowing,
  onLike,
  onComment,
  onRepost,
  onShare,
  onBetNow,
  onFollow,
  onProfileClick,
}: ReelCardProps) {
  const timeUntilEvent = formatDistanceToNow(new Date(reel.event_time));

  return (
    <div className="relative h-screen w-full bg-black snap-start snap-always">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${reel.thumbnail_url || 'https://images.pexels.com/photos/3873848/pexels-photo-3873848.jpeg?auto=compress&cs=tinysrgb&w=800'})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      </div>

      <div className="relative h-full flex flex-col justify-between p-5 pt-24 pb-32">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500 text-white text-sm font-bold rounded-full">
              {reel.sport_name}
            </span>
            {reel.is_live && (
              <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full flex items-center gap-1 animate-pulse">
                <span className="w-2 h-2 bg-white rounded-full" />
                LIVE
              </span>
            )}
            {reel.is_featured && (
              <span className="px-3 py-1 bg-amber-500 text-white text-sm font-bold rounded-full">
                Best Bet
              </span>
            )}
            {reel.is_trending && (
              <span className="px-3 py-1 bg-purple-500 text-white text-sm font-bold rounded-full flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Trending
              </span>
            )}
          </div>

          <h2 className="text-white text-2xl font-bold leading-tight drop-shadow-lg">
            {reel.event_title}
          </h2>

          <div className="flex items-center gap-2 text-white/90">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">{timeUntilEvent}</span>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <div>
              <div className="text-white/70 text-xs font-medium">
                {reel.betting_market}
              </div>
              <div className="text-white text-2xl font-bold">{reel.odds.toFixed(2)}</div>
            </div>
            <button
              onClick={onBetNow}
              className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Bet Now
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onProfileClick}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-lg ring-2 ring-white/50"
            >
              {reel.profiles?.username?.charAt(0).toUpperCase() || 'U'}
            </button>
            <div className="flex flex-col">
              <span className="text-white font-bold drop-shadow-md">
                @{reel.profiles?.username || 'user'}
              </span>
              {!isFollowing && (
                <button
                  onClick={onFollow}
                  className="text-emerald-400 text-sm font-bold hover:text-emerald-300 transition-colors text-left"
                >
                  + Follow
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={onLike}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={`p-3 rounded-full backdrop-blur-md transition-all ${
                isLiked
                  ? 'bg-red-500 text-white'
                  : 'bg-white/10 text-white group-hover:bg-white/20'
              }`}>
                <Heart
                  className="w-7 h-7"
                  fill={isLiked ? 'currentColor' : 'none'}
                />
              </div>
              <span className="text-white text-sm font-bold drop-shadow">
                {reel.likes_count}
              </span>
            </button>

            <button
              onClick={onComment}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white group-hover:bg-white/20 transition-all">
                <MessageCircle className="w-7 h-7" />
              </div>
              <span className="text-white text-sm font-bold drop-shadow">
                {reel.comments_count}
              </span>
            </button>

            <button
              onClick={onRepost}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={`p-3 rounded-full backdrop-blur-md transition-all ${
                isReposted
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/10 text-white group-hover:bg-white/20'
              }`}>
                <Repeat2 className="w-7 h-7" />
              </div>
              <span className="text-white text-sm font-bold drop-shadow">
                {reel.reposts_count}
              </span>
            </button>

            <button
              onClick={onShare}
              className="flex flex-col items-center gap-1 group"
            >
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white group-hover:bg-white/20 transition-all">
                <Share2 className="w-7 h-7" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

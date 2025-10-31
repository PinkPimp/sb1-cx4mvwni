import { TrendingUp, Trophy, X } from 'lucide-react';
import { useState, useEffect } from 'react';

type SocialBannerProps = {
  message: string;
  type: 'win' | 'repost' | 'trending';
};

export default function SocialBanner({ message, type }: SocialBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  const bgColor =
    type === 'win'
      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
      : type === 'repost'
      ? 'bg-gradient-to-r from-blue-500 to-blue-600'
      : 'bg-gradient-to-r from-purple-500 to-purple-600';

  const Icon = type === 'win' ? Trophy : type === 'trending' ? TrendingUp : Trophy;

  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-40 ${bgColor} text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-slide-down max-w-md`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="text-sm font-medium flex-1">{message}</p>
      <button
        onClick={() => setIsVisible(false)}
        className="p-1 hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

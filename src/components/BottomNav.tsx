import { Home, Compass, FileText, Activity, User } from 'lucide-react';

type BottomNavProps = {
  activeTab: 'home' | 'explore' | 'betslip' | 'activity' | 'profile';
  onTabChange: (tab: 'home' | 'explore' | 'betslip' | 'activity' | 'profile') => void;
};

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home' as const, icon: Home, label: 'Home' },
    { id: 'explore' as const, icon: Compass, label: 'Explore' },
    { id: 'betslip' as const, icon: FileText, label: 'Bet Slip' },
    { id: 'activity' as const, icon: Activity, label: 'Activity' },
    { id: 'profile' as const, icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-t border-white/10">
      <div className="flex items-center justify-around px-2 py-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? 'text-emerald-400'
                  : 'text-gray-400 hover:text-white'
              }`}
              aria-label={tab.label}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

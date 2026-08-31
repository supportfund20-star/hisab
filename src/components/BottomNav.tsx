import React from 'react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const items: { id: NavigationTab; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'হোম', icon: 'home' },
    { id: 'meals', label: 'মিল', icon: 'restaurant_menu' },
    { id: 'expenses', label: 'বাজার', icon: 'shopping_bag' },
    { id: 'payments', label: 'টাকা', icon: 'account_balance_wallet' },
    { id: 'chat', label: 'চ্যাট', icon: 'forum' },
    { id: 'reports', label: 'রিপোর্ট', icon: 'description' },
  ];

  return (
    <nav 
      id="mobile-bottom-nav"
      className="bg-[#f7f9fb] text-[#091426] fixed bottom-0 left-0 w-full z-50 md:hidden border-t border-[#c5c6cd] shadow-lg flex justify-around items-center h-16 px-1 safe-area-bottom select-none"
    >
      {items.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            id={`mobile-nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-150 active:scale-90 ${
              isActive
                ? 'bg-[#6cf8bb] text-[#00714d] font-bold shadow-xs'
                : 'text-[#45474c] hover:bg-[#eceef0]'
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{
                fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
              }}
            >
              {item.icon}
            </span>
            <span className="text-[11px] font-label leading-tight mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

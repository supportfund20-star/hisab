import React from 'react';
import { NavigationTab, ViewRole, Member, AuthUser } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  viewRole: ViewRole;
  setViewRole: (role: ViewRole) => void;
  onOpenQuickAdd: () => void;
  members: Member[];
  selectedMemberId: string;
  setSelectedMemberId: (id: string) => void;
  currentUser?: AuthUser | null;
  onLogout?: () => void;
  onViewWebsite?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  viewRole,
  setViewRole,
  onOpenQuickAdd,
  members,
  selectedMemberId,
  setSelectedMemberId,
  currentUser,
  onLogout,
  onViewWebsite,
}) => {
  const navItems: { id: NavigationTab; label: string; icon: string; badge?: string }[] = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'dashboard' },
    { id: 'meals', label: 'মিল ম্যানেজমেন্ট', icon: 'restaurant' },
    { id: 'expenses', label: 'বাজার খরচ', icon: 'shopping_cart' },
    { id: 'payments', label: 'পেমেন্ট', icon: 'payments' },
    { id: 'chat', label: 'মেস চ্যাট', icon: 'forum', badge: 'লাইভ' },
    { id: 'reports', label: 'রিপোর্ট', icon: 'assessment' },
  ];

  return (
    <nav 
      id="desktop-sidebar"
      className="bg-[#f2f4f6] text-[#091426] fixed left-0 top-0 h-screen w-[260px] hidden md:flex border-r border-[#c5c6cd] flex-col py-4 px-4 z-40 select-none shadow-sm"
    >
      {/* Brand Header */}
      <div className="mb-4 flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-full bg-[#1e293b] text-[#8590a6] flex items-center justify-center font-bold text-lg shadow-sm">
          <span className="material-symbols-outlined text-[#6cf8bb]">corporate_fare</span>
        </div>
        <div>
          <h1 className="font-heading text-[19px] font-bold text-[#191c1e] leading-tight m-0">
            আমাদের মেস
          </h1>
          <p className="text-[#45474c] text-[13px] font-label m-0">
            {viewRole === 'admin' ? 'অ্যাডমিন প্যানেল' : 'সদস্য ড্যাশবোর্ড'}
          </p>
        </div>
      </div>

      {/* Role / Perspective Switcher - Shown if logged in as Admin */}
      {currentUser?.role === 'admin' ? (
        <div className="mb-4 bg-[#e0e3e5] p-1 rounded-xl flex items-center gap-1">
          <button
            id="btn-role-admin"
            onClick={() => setViewRole('admin')}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewRole === 'admin'
                ? 'bg-[#091426] text-white shadow-sm'
                : 'text-[#45474c] hover:text-[#191c1e]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">admin_panel_settings</span>
            অ্যাডমিন
          </button>
          <button
            id="btn-role-member"
            onClick={() => setViewRole('member')}
            className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              viewRole === 'member'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'text-[#45474c] hover:text-[#191c1e]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">person</span>
            সদস্য
          </button>
        </div>
      ) : (
        <div className="mb-4 bg-white p-2.5 rounded-xl border border-[#c5c6cd] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#091426] text-[#6cf8bb] flex items-center justify-center font-bold text-xs shrink-0">
            {currentUser?.name?.charAt(0) || 'M'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#191c1e] truncate m-0">{currentUser?.name || 'সদস্য'}</p>
            <p className="text-[10px] text-[#75777d] font-mono m-0">বিপি: {currentUser?.bpNumber}</p>
          </div>
        </div>
      )}

      {/* If in Member view and Admin is previewing, show member switcher dropdown */}
      {viewRole === 'member' && currentUser?.role === 'admin' && (
        <div className="mb-4 bg-white p-2.5 rounded-xl border border-[#c5c6cd]">
          <label className="block text-[11px] text-[#75777d] font-label uppercase tracking-wider mb-1 font-semibold">
            সদস্য ভিউ নির্বাচন:
          </label>
          <select
            id="select-active-member"
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="w-full bg-[#f2f4f6] text-xs font-medium text-[#191c1e] py-1.5 px-2 rounded-lg border border-[#c5c6cd] outline-none focus:border-[#091426]"
          >
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.room})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Main Navigation Links */}
      <ul className="flex flex-col gap-1.5 flex-grow">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                id={`nav-link-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium text-[15px] text-left active:scale-[0.98] ${
                  isActive
                    ? 'text-[#091426] font-bold bg-[#d8e3fb] shadow-xs'
                    : 'text-[#45474c] hover:text-[#191c1e] hover:bg-[#e6e8ea]'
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
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-[#d8f8e8] text-[#006c49] border border-[#006c49]/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Bottom CTA & Actions */}
      <div className="mt-auto flex flex-col gap-2 pt-3 border-t border-[#c5c6cd]">
        {viewRole === 'admin' ? (
          <button
            id="btn-quick-add-sidebar"
            onClick={onOpenQuickAdd}
            className="w-full bg-[#091426] text-white py-2.5 px-4 rounded-xl font-label text-sm hover:bg-[#1e293b] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm font-semibold cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            হিসাব যোগ করুন
          </button>
        ) : (
          <div className="bg-[#e0e3e5]/70 border border-[#c5c6cd] rounded-xl p-2.5 text-center">
            <p className="text-[11px] font-semibold text-[#45474c] m-0 flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-[#006c49]">visibility</span>
              সদস্য ভিউ মোড
            </p>
          </div>
        )}

        <ul className="flex flex-col gap-1 pt-1">
          {onViewWebsite && (
            <li>
              <button
                id="btn-view-website-sidebar"
                onClick={onViewWebsite}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-[14px] text-left text-[#006c49] hover:bg-[#d8f8e8] font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">public</span>
                মূল ওয়েবসাইট
              </button>
            </li>
          )}
          <li>
            <button
              id="nav-link-settings"
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-[14px] text-left ${
                activeTab === 'settings'
                  ? 'text-[#091426] font-bold bg-[#d8e3fb]'
                  : 'text-[#45474c] hover:text-[#191c1e] hover:bg-[#e6e8ea]'
              }`}
            >
              <span className="material-symbols-outlined text-[19px]">settings</span>
              সেটিংস
            </button>
          </li>
          {onLogout && (
            <li>
              <button
                id="btn-logout-sidebar"
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2 text-[#ba1a1a] hover:bg-[#ffdad6] transition-all rounded-lg text-[14px] font-semibold text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-[19px]">logout</span>
                লগআউট
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

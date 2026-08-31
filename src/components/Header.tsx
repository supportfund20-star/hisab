import React, { useState } from 'react';
import { ViewRole, Member, AuthUser } from '../types';

interface HeaderProps {
  title: string;
  viewRole: ViewRole;
  setViewRole: (role: ViewRole) => void;
  notifications: { id: string; text: string; time: string; read: boolean }[];
  currentMember: Member;
  onOpenQuickAdd: () => void;
  currentUser?: AuthUser | null;
  onLogout?: () => void;
  onViewWebsite?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  viewRole,
  setViewRole,
  notifications,
  currentMember,
  onOpenQuickAdd,
  currentUser,
  onLogout,
  onViewWebsite,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header 
      id="top-header"
      className="bg-[#f7f9fb] border-b border-[#c5c6cd] flex justify-between items-center w-full px-4 md:px-6 h-16 shrink-0 z-30 sticky top-0 backdrop-blur-xs"
    >
      {/* Mobile Brand / Title */}
      <div className="flex items-center gap-2 md:hidden">
        <div className="w-8 h-8 rounded-full bg-[#091426] text-[#6cf8bb] flex items-center justify-center font-bold text-xs">
          মেস
        </div>
        <div className="font-heading font-bold text-base text-[#091426] truncate max-w-[150px]">
          {title || 'আমাদের মেস'}
        </div>
      </div>

      {/* Desktop breadcrumb / role indicator */}
      <div className="hidden md:flex items-center gap-3">
        <span className="text-xs uppercase tracking-wider font-semibold font-label text-[#75777d]">
          {viewRole === 'admin' ? 'ম্যানেজার কন্ট্রোল' : 'সদস্য ইন্টারফেস'}
        </span>
        <span className="text-[#c5c6cd]">•</span>
        <span className="text-xs bg-[#d8e3fb] text-[#111c2d] px-2.5 py-1 rounded-full font-medium">
          {viewRole === 'admin' ? 'অ্যাডমিন মোড' : `${currentMember.name} (${currentMember.room})`}
        </span>
        <span className="inline-flex items-center gap-1 bg-[#d8f8e8] text-[#006c49] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[#006c49]/20 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00714d] animate-pulse" />
          ফায়ারবেস ক্লাউড লাইভ
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 md:gap-3">
        {onViewWebsite && (
          <button
            id="btn-header-view-website"
            onClick={onViewWebsite}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#c5c6cd] text-xs font-bold text-[#006c49] bg-white hover:bg-[#d8f8e8] transition-colors cursor-pointer"
            title="মেসের মূল ওয়েবসাইট দেখুন"
          >
            <span className="material-symbols-outlined text-[16px]">public</span>
            <span className="hidden sm:inline">ওয়েবসাইট</span>
          </button>
        )}

        {/* Quick Add CTA on Mobile Header (Admin only) */}
        {viewRole === 'admin' && (
          <button
            id="btn-header-quick-add"
            onClick={onOpenQuickAdd}
            className="md:hidden bg-[#091426] text-white p-2 rounded-lg text-xs flex items-center gap-1 font-medium"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
          </button>
        )}

        {/* Perspective toggle button on header - Only if admin or testing */}
        {currentUser?.role === 'admin' && (
          <button
            id="btn-header-role-toggle"
            onClick={() => setViewRole(viewRole === 'admin' ? 'member' : 'admin')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c5c6cd] text-xs font-semibold hover:bg-[#e6e8ea] text-[#191c1e] transition-colors"
            title="ভিউ মোড পরিবর্তন করুন"
          >
            <span className="material-symbols-outlined text-[16px]">
              {viewRole === 'admin' ? 'visibility' : 'admin_panel_settings'}
            </span>
            <span>{viewRole === 'admin' ? 'সদস্য ভিউ' : 'অ্যাডমিন প্যানেল'}</span>
          </button>
        )}

        {/* Logout Quick Button */}
        {onLogout && (
          <button
            id="btn-header-logout"
            onClick={onLogout}
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#ba1a1a] hover:bg-[#ffdad6]/60 transition-colors"
            title="লগআউট করুন"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>লগআউট</span>
          </button>
        )}

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="btn-notifications-toggle"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="text-[#45474c] hover:bg-[#e6e8ea] transition-colors p-2 rounded-full active:opacity-80 flex items-center justify-center relative cursor-pointer"
            aria-label="নোটিফিকেশন"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ba1a1a] rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div 
              id="notifications-dropdown"
              className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-[#c5c6cd] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
            >
              <div className="px-4 py-2 border-b border-[#e0e3e5] flex justify-between items-center">
                <span className="font-heading font-bold text-sm text-[#191c1e]">নোটিফিকেশন</span>
                <span className="text-xs bg-[#d8e3fb] text-[#111c2d] px-2 py-0.5 rounded-full font-medium">
                  {unreadCount} নতুন
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-[#f2f4f6]">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 hover:bg-[#f7f9fb] transition-colors">
                    <p className="text-xs text-[#191c1e] font-medium leading-snug">{n.text}</p>
                    <p className="text-[10px] text-[#75777d] mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar Button */}
        <div className="relative">
          <button
            id="btn-profile-toggle"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="text-[#45474c] hover:bg-[#e6e8ea] transition-colors p-1.5 rounded-full active:opacity-80 flex items-center justify-center cursor-pointer"
            aria-label="ব্যবহারকারীর তথ্য"
          >
            <div className="w-8 h-8 rounded-full bg-[#1e293b] text-[#6cf8bb] flex items-center justify-center font-bold text-sm">
              {viewRole === 'admin' ? 'A' : currentMember.initial}
            </div>
          </button>

          {/* Profile Menu Dropdown */}
          {showProfileMenu && (
            <div 
              id="profile-dropdown"
              className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#c5c6cd] py-2 z-50"
            >
              <div className="px-4 py-2.5 border-b border-[#e0e3e5]">
                <p className="text-sm font-bold text-[#191c1e]">
                  {viewRole === 'admin' ? (currentUser?.name || 'অ্যাডমিন / ম্যানেজার') : currentMember.name}
                </p>
                <p className="text-xs text-[#75777d]">
                  {viewRole === 'admin' ? `BP: ${currentUser?.bpNumber || 'ADMIN-101'}` : `BP: ${currentMember.room} • ${currentMember.phone}`}
                </p>
              </div>
              <div className="py-1">
                {currentUser?.role === 'admin' && (
                  <button
                    onClick={() => {
                      setViewRole(viewRole === 'admin' ? 'member' : 'admin');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-[#191c1e] hover:bg-[#f2f4f6] flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px]">sync_alt</span>
                    {viewRole === 'admin' ? 'সদস্য ভিউ দেখুন' : 'অ্যাডমিন প্যানেলে ফিরুন'}
                  </button>
                )}

                {onLogout && (
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-bold text-[#ba1a1a] hover:bg-[#ffdad6]/50 flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                    লগআউট করুন
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { Member, MessSettings, ViewRole } from '../types';

interface SettingsViewProps {
  settings: MessSettings;
  setSettings: React.Dispatch<React.SetStateAction<MessSettings>>;
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  onAddMember?: (data: { name: string; room?: string; phone?: string }) => void;
  onDeleteMember?: (id: string) => void;
  onResetData: () => void;
  viewRole?: ViewRole;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  setSettings,
  members,
  setMembers,
  onAddMember,
  onDeleteMember,
  onResetData,
  viewRole = 'admin',
}) => {
  const [messName, setMessName] = useState(settings.messName);
  const [currentMonth, setCurrentMonth] = useState(settings.currentMonth);
  const [managerName, setManagerName] = useState(settings.managerName);
  const [managerPhone, setManagerPhone] = useState(settings.managerPhone);
  const [adminBpNumber, setAdminBpNumber] = useState(settings.adminBpNumber || 'ADMIN-101');
  const [adminPassword, setAdminPassword] = useState(settings.adminPassword || 'admin123');

  // New Member Modal/Form state
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRoom, setNewMemberRoom] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberPassword, setNewMemberPassword] = useState('123456');

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    if (viewRole !== 'admin') return;
    setSettings((prev) => ({
      ...prev,
      messName,
      currentMonth,
      managerName,
      managerPhone,
      adminBpNumber: adminBpNumber.trim() || 'ADMIN-101',
      adminPassword: adminPassword.trim() || 'admin123',
    }));
    alert('মেস সেটিংস সফলভাবে আপডেট করা হয়েছে!');
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (viewRole !== 'admin') return;
    if (!newMemberName.trim()) return;

    if (onAddMember) {
      onAddMember({
        name: newMemberName,
        room: newMemberRoom,
        phone: newMemberPhone,
        password: newMemberPassword,
      });
    } else {
      const colors = [
        'bg-[#d8e3fb] text-[#111c2d]',
        'bg-[#6cf8bb] text-[#00714d]',
        'bg-[#ffddb8] text-[#653e00]',
        'bg-[#e0e3e5] text-[#191c1e]',
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      const newMember: Member = {
        id: `m-${Date.now()}`,
        name: newMemberName.trim(),
        room: newMemberRoom.trim() || 'BP-101',
        phone: newMemberPhone.trim() || '০১৭০০-০০০০০০',
        password: newMemberPassword.trim() || '123456',
        initial: newMemberName.trim().charAt(0),
        avatarColor: randomColor,
        status: 'active',
        joinedDate: '২০২৪-০১-০১',
      };

      setMembers((prev) => [...prev, newMember]);
    }

    setNewMemberName('');
    setNewMemberRoom('');
    setNewMemberPhone('');
    setNewMemberPassword('123456');
  };

  const handleDeleteMember = (id: string) => {
    if (viewRole !== 'admin') return;
    if (confirm('আপনি কি নিশ্চিত যে এই সদস্যকে মুছে ফেলতে চান?')) {
      if (onDeleteMember) {
        onDeleteMember(id);
      } else {
        setMembers((prev) => prev.filter((m) => m.id !== id));
      }
    }
  };

  return (
    <div id="settings-view" className="space-y-6">
      {/* View Role Notice Banner if Member */}
      {viewRole === 'member' && (
        <div className="bg-[#d8e3fb]/60 border border-[#b6c7ea] rounded-xl p-3.5 flex items-center gap-3 text-xs md:text-sm text-[#111c2d]">
          <span className="material-symbols-outlined text-[#091426] text-[22px]">visibility</span>
          <div>
            <p className="font-bold m-0 text-[#091426]">মেস তথ্য (সদস্য রিড-অনলি ভিউ)</p>
            <p className="text-[#45474c] m-0 text-xs mt-0.5">
              এখানে মেসের সাধারণ তথ্য ও মেম্বার তালিকা প্রদর্শিত হচ্ছে। সদস্য যোগ বা কনফিগারেশন পরিবর্তন কেবল মেস ম্যানেজারের জন্য উন্মুক্ত।
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs">
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] tracking-tight mb-1">
          মেস সেটিংস ও মেম্বার তথ্য
        </h1>
        <p className="text-[#45474c] text-sm md:text-base">
          {viewRole === 'admin'
            ? 'মেসের নাম, চলতি হিসাবের মাস, ম্যানেজার তথ্য এবং সদস্য তালিকা নিয়ন্ত্রণ করুন।'
            : 'মেসের সাধারণ তথ্য এবং সদস্য তালিকা।'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: General Mess Settings (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-[#c5c6cd] p-5 md:p-6 shadow-xs space-y-5">
          <h2 className="font-heading text-lg font-bold text-[#191c1e] flex items-center gap-2 m-0">
            <span className="material-symbols-outlined text-[#091426]">tune</span>
            সাধারণ মেস কনফিগারেশন
          </h2>

          <form onSubmit={handleSaveGeneral} className="space-y-4">
            <div>
              <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">মেসের নাম</label>
              <input
                type="text"
                value={messName}
                onChange={(e) => setMessName(e.target.value)}
                disabled={viewRole !== 'admin'}
                className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] font-semibold outline-none disabled:opacity-75"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">চলতি মাস</label>
              <input
                type="text"
                value={currentMonth}
                onChange={(e) => setCurrentMonth(e.target.value)}
                disabled={viewRole !== 'admin'}
                className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] outline-none disabled:opacity-75"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">ম্যানেজারের নাম</label>
                <input
                  type="text"
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  disabled={viewRole !== 'admin'}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] outline-none disabled:opacity-75"
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">মোবাইল নম্বর</label>
                <input
                  type="text"
                  value={managerPhone}
                  onChange={(e) => setManagerPhone(e.target.value)}
                  disabled={viewRole !== 'admin'}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] outline-none disabled:opacity-75"
                />
              </div>
            </div>

            {/* Admin Login Credentials Configuration */}
            {viewRole === 'admin' && (
              <div className="p-3.5 bg-[#f2f4f6] rounded-xl border border-[#c5c6cd]/80 space-y-3">
                <p className="text-xs font-bold text-[#091426] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
                  <span>অ্যাডমিন লগইন তথ্য (লগইন ক্রেডেনশিয়াল)</span>
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-label text-[#45474c] mb-1 font-semibold">অ্যাডমিন বিপি নম্বর</label>
                    <input
                      type="text"
                      value={adminBpNumber}
                      onChange={(e) => setAdminBpNumber(e.target.value)}
                      className="w-full bg-white border border-[#c5c6cd] rounded-lg px-3 py-1.5 text-xs text-[#191c1e] font-mono font-bold uppercase outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-label text-[#45474c] mb-1 font-semibold">অ্যাডমিন পাসওয়ার্ড</label>
                    <input
                      type="text"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-white border border-[#c5c6cd] rounded-lg px-3 py-1.5 text-xs text-[#191c1e] font-mono outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {viewRole === 'admin' && (
              <button
                type="submit"
                className="bg-[#091426] text-white py-2.5 px-5 rounded-lg text-xs font-bold hover:bg-[#1e293b] transition-all shadow-xs cursor-pointer"
              >
                সেটিংস সংরক্ষণ করুন
              </button>
            )}
          </form>

          {/* Reset sample data - Admin only */}
          {viewRole === 'admin' && (
            <div className="pt-5 border-t border-[#e0e3e5]">
              <h3 className="text-sm font-bold text-[#ba1a1a] mb-1">ডিফল্ট ডাটা রিসেট</h3>
              <p className="text-xs text-[#75777d] mb-3">
                সকল মডিফাইড খরচ, জমা ও মিল রেকর্ড প্রাথমিক ডেমো অবস্থায় ফিরিয়ে নিতে চান?
              </p>
              <button
                type="button"
                onClick={() => {
                  if (confirm('আপনি কি নিশ্চিত যে সমস্ত ডাটা ডিফল্ট অবস্থায় রিসেট করতে চান?')) {
                    onResetData();
                  }
                }}
                className="bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/30 hover:bg-[#ba1a1a] hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                সকল ডাটা রিসেট করুন
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Member List & Add Member (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-[#c5c6cd] p-5 md:p-6 shadow-xs space-y-5">
          {/* Add member form - Admin only */}
          {viewRole === 'admin' && (
            <>
              <h2 className="font-heading text-lg font-bold text-[#191c1e] flex items-center gap-2 m-0">
                <span className="material-symbols-outlined text-[#006c49]">group_add</span>
                নতুন মেম্বার যুক্ত করুন
              </h2>

              <form onSubmit={handleAddMember} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="সদস্যের নাম *"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                    required
                  />
                  <input
                    type="text"
                    placeholder="বিপি নম্বর (যেমন: BP-101)"
                    value={newMemberRoom}
                    onChange={(e) => setNewMemberRoom(e.target.value)}
                    className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="মোবাইল নম্বর"
                    value={newMemberPhone}
                    onChange={(e) => setNewMemberPhone(e.target.value)}
                    className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="লগইন পাসওয়ার্ড (যেমন: 123456)"
                    value={newMemberPassword}
                    onChange={(e) => setNewMemberPassword(e.target.value)}
                    className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] font-mono outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#006c49] text-white py-2 px-4 rounded-lg text-xs font-bold hover:bg-[#005236] transition-all shadow-xs cursor-pointer"
                >
                  + মেম্বার যোগ করুন
                </button>
              </form>
            </>
          )}

          {/* Members List Table */}
          <div className={viewRole === 'admin' ? 'pt-4 border-t border-[#e0e3e5]' : ''}>
            <h3 className="text-sm font-bold text-[#191c1e] mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#091426] text-[18px]">group</span>
              বর্তমান সদস্য তালিকা ({members.length} জন)
            </h3>
            <div className="max-h-80 overflow-y-auto divide-y divide-[#f2f4f6]">
              {members.map((m) => (
                <div key={m.id} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-full ${m.avatarColor} flex items-center justify-center font-bold text-xs`}>
                      {m.initial}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#191c1e] m-0 flex items-center gap-2">
                        <span>{m.name}</span>
                        <span className="text-[10px] bg-[#d8e3fb] text-[#111c2d] px-1.5 py-0.2 rounded font-mono font-semibold">
                          {m.room}
                        </span>
                      </p>
                      <p className="text-[10px] text-[#75777d] m-0">
                        {m.phone} {viewRole === 'admin' && <span className="font-mono text-[#091426] font-semibold">• পাসওয়ার্ড: {m.password || '123456'}</span>}
                      </p>
                    </div>
                  </div>
                  {viewRole === 'admin' && (
                    <button
                      onClick={() => handleDeleteMember(m.id)}
                      className="text-[#75777d] hover:text-[#ba1a1a] p-1 rounded-md transition-colors cursor-pointer"
                      title="মুছুন"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

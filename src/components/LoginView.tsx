import React, { useState } from 'react';
import { Member, MessSettings } from '../types';

interface LoginViewProps {
  onLogin: (bpNumber: string, password: string) => { success: boolean; message?: string };
  members: Member[];
  settings: MessSettings;
  onBackToHome?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin, members, settings, onBackToHome }) => {
  const [bpNumber, setBpNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      const res = onLogin(bpNumber, password);
      if (!res.success) {
        setErrorMessage(res.message || 'ভুল বিপি নম্বর অথবা পাসওয়ার্ড!');
        setIsLoading(false);
      }
    }, 250);
  };

  const handleQuickAdminLogin = () => {
    const adminBp = settings.adminBpNumber || 'ADMIN-101';
    const adminPass = settings.adminPassword || 'admin123';
    setBpNumber(adminBp);
    setPassword(adminPass);
    setErrorMessage(null);
    onLogin(adminBp, adminPass);
  };

  const handleQuickMemberLogin = (member: Member) => {
    const memberPass = member.password || '123456';
    setBpNumber(member.room);
    setPassword(memberPass);
    setErrorMessage(null);
    onLogin(member.room, memberPass);
  };

  const activeMembers = members.filter((m) => m.status === 'active').slice(0, 4);

  return (
    <div className="min-h-screen w-full bg-[#f7f9fb] flex flex-col justify-center items-center p-4 sm:p-6 font-bengali">
      {/* Background decoration subtle glow */}
      <div className="w-full max-w-md">
        {/* Branding Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#091426] text-[#6cf8bb] shadow-lg mb-3">
            <span className="material-symbols-outlined text-[34px]">restaurant</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] tracking-tight">
            {settings.messName || 'আমাদের মেস'}
          </h1>
          <p className="text-sm text-[#5a5d62] mt-1 font-medium">
            স্মার্ট মেস ও মিল ম্যানেজমেন্ট সিস্টেম
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl border border-[#c5c6cd]/80 shadow-xl p-6 sm:p-8 relative">
          {onBackToHome && (
            <button
              id="btn-back-to-website"
              type="button"
              onClick={onBackToHome}
              className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#006c49] hover:text-[#091426] hover:bg-[#eaf0f8] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>মূল ওয়েবসাইটে ফিরে যান</span>
            </button>
          )}

          <div className="mb-5 pb-4 border-b border-[#e0e3e5]">
            <h2 className="text-lg font-bold text-[#191c1e] font-heading">
              লগইন করুন
            </h2>
            <p className="text-xs text-[#75777d] mt-0.5">
              অ্যাডমিন অথবা মেস সদস্য হিসেবে ড্যাশবোর্ডে প্রবেশ করতে আপনার তথ্য দিন
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-3.5 bg-[#ffdad6] border border-[#ba1a1a]/30 text-[#93000a] text-xs font-semibold rounded-xl flex items-center gap-2.5 animate-in fade-in duration-200">
              <span className="material-symbols-outlined text-[20px] shrink-0">error</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* BP Number Input */}
            <div>
              <label 
                htmlFor="login-bp-number"
                className="block text-xs font-label font-bold text-[#45474c] mb-1.5"
              >
                বিপি নম্বর (BP Number) <span className="text-[#ba1a1a]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#75777d]">
                  <span className="material-symbols-outlined text-[20px]">badge</span>
                </div>
                <input
                  id="login-bp-number"
                  type="text"
                  required
                  placeholder="যেমন: ADMIN-101 অথবা BP-101"
                  value={bpNumber}
                  onChange={(e) => setBpNumber(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#191c1e] font-medium outline-none focus:border-[#091426] focus:ring-2 focus:ring-[#091426]/20 transition-all uppercase placeholder:normal-case"
                />
              </div>
              <p className="text-[11px] text-[#75777d] mt-1">
                অ্যাডমিন বিপি: <code className="bg-[#e6e8ea] px-1 py-0.5 rounded text-[#091426] font-mono font-bold">{settings.adminBpNumber || 'ADMIN-101'}</code>
              </p>
            </div>

            {/* Password Input */}
            <div>
              <label 
                htmlFor="login-password"
                className="block text-xs font-label font-bold text-[#45474c] mb-1.5"
              >
                পাসওয়ার্ড (Password) <span className="text-[#ba1a1a]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#75777d]">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl pl-10 pr-10 py-2.5 text-sm text-[#191c1e] font-medium outline-none focus:border-[#091426] focus:ring-2 focus:ring-[#091426]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#75777d] hover:text-[#191c1e] transition-colors"
                  aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="btn-login-submit"
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#091426] text-white hover:bg-[#111c2d] active:scale-[0.99] transition-all py-3 rounded-xl font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-70 mt-2 cursor-pointer"
            >
              {isLoading ? (
                <span>লগইন হচ্ছে...</span>
              ) : (
                <>
                  <span>ড্যাশবোর্ডে প্রবেশ করুন</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Demo 1-Click Login Section for Easy Review */}
          <div className="mt-6 pt-5 border-t border-[#e0e3e5]">
            <p className="text-xs font-bold text-[#45474c] mb-2.5 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-[#00714d]">verified_user</span>
              <span>সহজে টেস্ট করার ডেমো অ্যাকাউন্ট:</span>
            </p>

            <div className="space-y-2">
              {/* Admin Demo Button */}
              <button
                type="button"
                id="btn-demo-admin-login"
                onClick={handleQuickAdminLogin}
                className="w-full bg-[#091426]/5 hover:bg-[#091426]/10 border border-[#091426]/20 rounded-xl px-3.5 py-2 text-left flex items-center justify-between transition-colors text-xs font-semibold text-[#091426]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-[#091426] text-white flex items-center justify-center text-xs font-bold">
                    A
                  </div>
                  <div>
                    <span className="font-bold">অ্যাডমিন / ম্যানেজার</span>
                    <span className="text-[#5a5d62] font-normal text-[11px] block font-mono">
                      BP: {settings.adminBpNumber || 'ADMIN-101'} • পাসওয়ার্ড: {settings.adminPassword || 'admin123'}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-bold bg-[#091426] text-white px-2 py-1 rounded-md">
                  লগইন
                </span>
              </button>

              {/* Members Quick Pick Buttons */}
              <div className="grid grid-cols-2 gap-2 mt-2">
                {activeMembers.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleQuickMemberLogin(m)}
                    className="bg-[#f2f4f6] hover:bg-[#e6e8ea] border border-[#c5c6cd] rounded-xl p-2 text-left flex items-center gap-2 transition-colors text-xs"
                    title={`লগইন করুন: ${m.name}`}
                  >
                    <div className={`w-6 h-6 rounded-full ${m.avatarColor} flex items-center justify-center text-[10px] font-bold shrink-0`}>
                      {m.initial}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-[#191c1e] truncate text-[11px]">{m.name.split(' ')[0]}</p>
                      <p className="text-[10px] text-[#75777d] font-mono">{m.room} • {m.password || '123456'}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#75777d] mt-4 font-medium">
          অ্যাডমিন নতুন সদস্য যোগ করার সময় মেম্বারের বিপি নম্বর ও পাসওয়ার্ড নির্ধারণ করতে পারবেন।
        </p>
      </div>
    </div>
  );
};

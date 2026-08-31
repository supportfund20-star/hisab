import React, { useState } from 'react';
import { Member, MessSettings, DailyMealRecord, ExpenseItem, PaymentRecord } from '../types';
import { toBengaliNumber } from '../utils/bengaliUtils';

interface HomePageProps {
  onGoToLogin: () => void;
  onQuickLogin: (bpNumber: string, password: string) => void;
  members: Member[];
  settings: MessSettings;
  dailyMeals: DailyMealRecord[];
  expenses: ExpenseItem[];
  payments: PaymentRecord[];
  calculatedMealRate: number;
  totalMarketExpense: number;
  totalMessMeals: number;
  morningEaters: number;
  lunchEaters: number;
  todayTotalMealCount: number;
  currentFundBalance: number;
  isLoggedIn?: boolean;
  onGoToDashboard?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onGoToLogin,
  onQuickLogin,
  members,
  settings,
  calculatedMealRate,
  totalMarketExpense,
  totalMessMeals,
  morningEaters,
  lunchEaters,
  todayTotalMealCount,
  currentFundBalance,
  isLoggedIn = false,
  onGoToDashboard,
}) => {
  // Calculator state
  const [calcExpense, setCalcExpense] = useState<number>(15000);
  const [calcMeals, setCalcMeals] = useState<number>(300);
  const calculatedRate = calcMeals > 0 ? (calcExpense / calcMeals).toFixed(2) : '0.00';

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMsg.trim()) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setContactName('');
      setContactPhone('');
      setContactMsg('');
      setContactSubmitted(false);
    }, 4000);
  };

  const activeMembersCount自然的 = members.filter((m) => m.status === 'active').length;

  return (
    <div id="mess-public-homepage" className="min-h-screen bg-[#f7f9fb] text-[#191c1e] font-bengali flex flex-col">
      {/* 1. TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#c5c6cd]/70 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#091426] text-[#6cf8bb] flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-[24px]">corporate_fare</span>
            </div>
            <div>
              <a href="#hero" className="text-xl font-heading font-extrabold text-[#091426] tracking-tight hover:opacity-90 block leading-tight">
                {settings.messName || 'আমাদের মেস'}
              </a>
              <span className="text-[11px] text-[#5a5d62] font-medium tracking-wide">
                ডিজিটাল মেস ও মিল ম্যানেজমেন্ট সিস্টেম
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#45474c]">
            <a href="#hero" className="hover:text-[#091426] transition-colors">হোম</a>
            <a href="#live-stats" className="hover:text-[#091426] transition-colors">আজকের হিসাব</a>
            <a href="#features" className="hover:text-[#091426] transition-colors">সুবিধাসমূহ</a>
            <a href="#calculator" className="hover:text-[#091426] transition-colors">মিল রেট ক্যালকুলেটর</a>
            <a href="#rules" className="hover:text-[#091426] transition-colors">মেস নিয়মাবলী</a>
            <a href="#contact" className="hover:text-[#091426] transition-colors">যোগাযোগ</a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {isLoggedIn ? (
              <button
                id="btn-nav-dashboard"
                onClick={onGoToDashboard}
                className="bg-[#006c49] text-white hover:bg-[#005237] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">dashboard</span>
                <span>ড্যাশবোর্ডে যান</span>
              </button>
            ) : (
              <>
                <button
                  id="btn-nav-login"
                  onClick={onGoToLogin}
                  className="bg-[#091426] text-white hover:bg-[#15233c] active:scale-[0.98] px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                  <span>লগইন করুন</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#eaf0f8] via-[#f7f9fb] to-[#f7f9fb] pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#c5c6cd]/50">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#091426]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[#6cf8bb]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#d8e3fb] text-[#091426] px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
                <span className="material-symbols-outlined text-[16px] text-[#00714d]">check_circle</span>
                <span>স্বচ্ছ ও আধুনিক মেস সমাধান</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-[#091426] tracking-tight leading-[1.2]">
                মেসের মিল ও খরচের হিসাব <br className="hidden sm:inline" />
                <span className="text-[#006c49]">সম্পূর্ণ ডিজিটাল ও ১০০% নির্ভুল</span>
              </h1>

              <p className="text-base sm:text-lg text-[#45474c] max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
                খাতা-কলমের ভুলভ্রান্তি ও হিসেবের ঝগড়া ভুলে যান। সকাল ও দুপুরের মিল এন্ট্রি, প্রতিদিনের বাজার খরচ, বিপি নম্বর ও পাসওয়ার্ড নিরাপত্তা এবং অটোমেটিক মিল রেট হিসাব রাখুন এক ছাদের নিচে।
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                {isLoggedIn ? (
                  <button
                    id="hero-btn-dashboard"
                    onClick={onGoToDashboard}
                    className="bg-[#091426] text-white hover:bg-[#1a2842] active:scale-95 px-6 py-3.5 rounded-xl font-heading font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">dashboard</span>
                    <span>সরাসরি ড্যাশবোর্ডে প্রবেশ করুন</span>
                  </button>
                ) : (
                  <>
                    <button
                      id="hero-btn-login"
                      onClick={onGoToLogin}
                      className="bg-[#091426] text-white hover:bg-[#1a2842] active:scale-95 px-6 py-3.5 rounded-xl font-heading font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">login</span>
                      <span>লগইন পোর্টাল</span>
                    </button>
                    <a
                      href="#live-stats"
                      className="bg-white text-[#091426] hover:bg-[#e0e3e5] border border-[#c5c6cd] px-5 py-3.5 rounded-xl font-heading font-bold text-sm sm:text-base flex items-center gap-2 shadow-xs transition-all"
                    >
                      <span className="material-symbols-outlined text-[20px] text-[#006c49]">analytics</span>
                      <span>আজকের লাইভ হিসাব</span>
                    </a>
                  </>
                )}
              </div>

              {/* Quick Demo Access Bar */}
              {!isLoggedIn && (
                <div className="pt-3 flex items-center justify-center lg:justify-start gap-2 text-xs text-[#5a5d62] font-medium flex-wrap">
                  <span className="font-bold text-[#091426]">সহজ ট্রাই:</span>
                  <button
                    onClick={() => onQuickLogin(settings.adminBpNumber || 'ADMIN-101', settings.adminPassword || 'admin123')}
                    className="bg-white hover:bg-[#e6e8ea] border border-[#c5c6cd] px-2.5 py-1 rounded-lg font-bold text-[#091426] text-xs transition-colors cursor-pointer shadow-2xs"
                  >
                    অ্যাডমিন ডেমো (BP: {settings.adminBpNumber || 'ADMIN-101'})
                  </button>
                  <button
                    onClick={() => onQuickLogin('BP-101', '123456')}
                    className="bg-white hover:bg-[#e6e8ea] border border-[#c5c6cd] px-2.5 py-1 rounded-lg font-bold text-[#091426] text-xs transition-colors cursor-pointer shadow-2xs"
                  >
                    সদস্য ডেমো (BP: BP-101)
                  </button>
                </div>
              )}
            </div>

            {/* Right Card / Interactive Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-[#c5c6cd] shadow-xl p-5 sm:p-6 relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#e0e3e5]">
                  <div>
                    <h3 className="font-heading font-bold text-[#091426] text-base sm:text-lg">
                      মেস ওভারভিউ ও রেট
                    </h3>
                    <p className="text-xs text-[#75777d] mt-0.5">রিয়েল-টাইম ক্যালকুলেটেড ডাটা</p>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-[#d8f8e8] text-[#006c49] text-xs font-bold px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[#00714d] animate-pulse"></span>
                    লাইভ সক্রিয়
                  </span>
                </div>

                {/* 4-Box Key Metric Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-[#f2f4f6] p-3.5 rounded-xl border border-[#e0e3e5]">
                    <span className="text-[11px] font-bold text-[#5a5d62] block mb-1">বর্তমান মিল রেট</span>
                    <p className="text-xl sm:text-2xl font-black text-[#006c49] font-mono leading-none">
                      ৳ {toBengaliNumber(calculatedMealRate.toFixed(1))}
                    </p>
                    <span className="text-[10px] text-[#75777d] mt-1 block">প্রতি মিল খরচ</span>
                  </div>

                  <div className="bg-[#f2f4f6] p-3.5 rounded-xl border border-[#e0e3e5]">
                    <span className="text-[11px] font-bold text-[#5a5d62] block mb-1">মোট সদস্য</span>
                    <p className="text-xl sm:text-2xl font-black text-[#091426] font-mono leading-none">
                      {toBengaliNumber(activeMembersCount自然的)} জন
                    </p>
                    <span className="text-[10px] text-[#75777d] mt-1 block">সক্রিয় মেম্বার</span>
                  </div>

                  <div className="bg-[#f2f4f6] p-3.5 rounded-xl border border-[#e0e3e5]">
                    <span className="text-[11px] font-bold text-[#5a5d62] block mb-1">মোট বাজার খরচ</span>
                    <p className="text-lg sm:text-xl font-bold text-[#ba1a1a] font-mono leading-none">
                      ৳ {toBengaliNumber(totalMarketExpense)}
                    </p>
                    <span className="text-[10px] text-[#75777d] mt-1 block">চলতি মাসে</span>
                  </div>

                  <div className="bg-[#f2f4f6] p-3.5 rounded-xl border border-[#e0e3e5]">
                    <span className="text-[11px] font-bold text-[#5a5d62] block mb-1">মেস ফান্ড ব্যালেন্স</span>
                    <p className="text-lg sm:text-xl font-bold text-[#091426] font-mono leading-none">
                      ৳ {toBengaliNumber(currentFundBalance)}
                    </p>
                    <span className="text-[10px] text-[#75777d] mt-1 block">হাতে নগদ তহবিল</span>
                  </div>
                </div>

                {/* Today's Meal Mini Status */}
                <div className="bg-[#eef2f6] p-3 rounded-xl flex items-center justify-between text-xs font-semibold text-[#191c1e]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#006c49]">restaurant_menu</span>
                    <span>আজকের মিল চালু:</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="bg-white px-2 py-0.5 rounded-md border border-[#c5c6cd]">
                      সকাল: {toBengaliNumber(morningEaters)}
                    </span>
                    <span className="bg-white px-2 py-0.5 rounded-md border border-[#c5c6cd]">
                      দুপুর: {toBengaliNumber(lunchEaters)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TODAY'S LIVE STATS & NOTICE BOARD */}
      <section id="live-stats" className="py-14 bg-white border-b border-[#c5c6cd]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-wider text-[#006c49] uppercase bg-[#d8f8e8] px-3 py-1 rounded-full">
              লাইভ আপডেট
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] mt-2">
              আজকের মিল স্ট্যাটাস ও মেস নোটিশ
            </h2>
            <p className="text-sm text-[#5a5d62] mt-1.5">
              মেসের বর্তমান কার্যক্রম ও আজকের মিল সংক্রান্ত সর্বশেষ তথ্যাবলী
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Morning Meal Box */}
            <div className="bg-[#f7f9fb] p-5 rounded-2xl border border-[#c5c6cd] hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#ffeed2] text-[#8c5000] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">wb_sunny</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#191c1e]">সকালের মিল</h3>
                </div>
                <span className="bg-[#d8f8e8] text-[#006c49] text-xs font-bold px-2.5 py-0.5 rounded-full">
                  সক্রিয়
                </span>
              </div>
              <p className="text-xs text-[#5a5d62] mb-3">
                সকালের মিল ০.৫ মিল হিসেবে কাউন্ট হয়। আগের দিন রাত ১০টার মধ্যে বন্ধ করা যাবে।
              </p>
              <div className="bg-white p-3 rounded-xl border border-[#e0e3e5] flex items-center justify-between text-xs font-bold">
                <span className="text-[#45474c]">মোট খাবে:</span>
                <span className="text-[#091426] text-sm font-mono">{toBengaliNumber(morningEaters)} জন</span>
              </div>
            </div>

            {/* Lunch Meal Box */}
            <div className="bg-[#f7f9fb] p-5 rounded-2xl border border-[#c5c6cd] hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#d8e3fb] text-[#004ba0] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">lunch_dining</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#191c1e]">দুপুরের মিল</h3>
                </div>
                <span className="bg-[#d8f8e8] text-[#006c49] text-xs font-bold px-2.5 py-0.5 rounded-full">
                  সক্রিয়
                </span>
              </div>
              <p className="text-xs text-[#5a5d62] mb-3">
                দুপুরের মিল ০.৫ মিল হিসেবে কাউন্ট হয়। সকাল ৯টার মধ্যে ম্যানেজারকে অবগত করতে হবে।
              </p>
              <div className="bg-white p-3 rounded-xl border border-[#e0e3e5] flex items-center justify-between text-xs font-bold">
                <span className="text-[#45474c]">মোট খাবে:</span>
                <span className="text-[#091426] text-sm font-mono">{toBengaliNumber(lunchEaters)} জন</span>
              </div>
            </div>

            {/* Notice Board Card */}
            <div className="bg-[#091426] text-white p-5 rounded-2xl shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-[#6cf8bb] text-[22px]">campaign</span>
                  <h3 className="font-heading font-bold text-base text-white">মেস নোটিশ বোর্ড</h3>
                </div>
                <ul className="space-y-2 text-xs text-[#c5c6cd]">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6cf8bb] font-bold">•</span>
                    <span>আগামীকালের সকালের মিল বন্ধ করতে আজ রাত ১০টার মধ্যে অ্যাপে আপডেট করুন।</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6cf8bb] font-bold">•</span>
                    <span>চলতি মাসের বাজার দায়িত্ব: রুম ১০১ ও ১০২ এর সদস্যরা।</span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-[#1e293b] flex items-center justify-between text-[11px] text-[#8590a6]">
                <span>ম্যানেজার অফিস</span>
                <span>নিয়মিত আপডেট হয়</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE FEATURES SECTION */}
      <section id="features" className="py-16 bg-[#f7f9fb] border-b border-[#c5c6cd]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-wider text-[#006c49] uppercase bg-[#d8f8e8] px-3 py-1 rounded-full">
              মেস ফিচারসমূহ
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] mt-2">
              কেন আমাদের ডিজিটাল মেস পোর্টাল সেরা?
            </h2>
            <p className="text-sm text-[#5a5d62] mt-1.5">
              আধুনিক মেস ও ব্যাচেলর হোস্টেল পরিচালনার জন্য প্রয়োজনীয় সব সুবিধা এক জায়গায়
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#eaf0f8] text-[#091426] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">tune</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                সকাল ও দুপুরের স্মার্ট মিল কাউন্ট
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                রাতের মিল ছাড়া মেসের বাস্তব নিয়মানুযায়ী সকাল (০.৫ মিল) ও দুপুর (০.৫ মিল) এবং মিল বন্ধ রাখার সুনির্দিষ্ট বিকল্প।
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#d8f8e8] text-[#006c49] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">badge</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                বিপি নম্বর ও পাসওয়ার্ড সিকিউরিটি
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                প্রত্যেক সদস্যের জন্য আলাদা বিপি নম্বর ও পাসওয়ার্ড। অ্যাডমিন ও সদস্যদের জন্য স্বয়ংক্রিয়ভাবে আলাদা ভিউ ও权限 কন্ট্রোল।
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">calculate</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                স্বয়ংক্রিয় মিল রেট হিসাব
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                বাজারের খরচের সাথে খাওয়া মোট মিল ভাগ করে প্রতি মুহূর্তের রিয়েল-টাইম মিল রেট ও প্রদেয় টাকা নির্ধারণ।
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#d8e3fb] text-[#004ba0] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">account_balance_wallet</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                জমা, খরচ ও ব্যালেন্স ট্র্যাকিং
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                কে কত টাকা ক্যাশ বা বিকাশ/নগদে জমা দিয়েছেন এবং কার কত টাকা মিল বাবদ খরচ হয়েছে তা প্রতিটি সদস্য নিজের প্রোফাইলে দেখতে পারেন।
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#f2e6ff] text-[#6b21a8] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">receipt_long</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                বাজার ভাউচার ও বিস্তারিত খতিয়ান
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                প্রতিদিনের চাল, ডাল, মাছ, মাংস ও তরকারির আইটেমভিত্তিক বাজার এন্ট্রি এবং কে বাজার করেছেন তার স্বয়ংক্রিয় হিসাব।
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd] shadow-2xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#fef3c7] text-[#b45309] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[26px]">print</span>
              </div>
              <h3 className="text-lg font-heading font-bold text-[#091426] mb-2">
                মাসিক সামারি ও প্রিন্ট শিট
              </h3>
              <p className="text-sm text-[#45474c] leading-relaxed">
                মাস শেষে এক ক্লিকে সম্পূর্ণ মেসের ফাইনাল হিসাব শিট জেনারেট ও প্রিন্ট করে মেস বোর্ডে ঝুলিয়ে দেওয়ার সুবিধা।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MEAL RATE CALCULATOR */}
      <section id="calculator" className="py-16 bg-white border-b border-[#c5c6cd]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-wider text-[#006c49] uppercase bg-[#d8f8e8] px-3 py-1 rounded-full">
              ইন্টারেক্টিভ টুল
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] mt-2">
              মিল রেট ক্যালকুলেটর
            </h2>
            <p className="text-sm text-[#5a5d62] mt-1">
              আপনার আনুমানিক বাজার খরচ ও মোট মিল দিয়ে তাৎক্ষণিক মিল রেট যাচাই করুন
            </p>
          </div>

          <div className="bg-[#f7f9fb] rounded-2xl border border-[#c5c6cd] p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold text-[#45474c] mb-2 font-label">
                  মোট বাজার খরচ (টাকা)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#75777d] font-bold">৳</span>
                  <input
                    type="number"
                    value={calcExpense}
                    onChange={(e) => setCalcExpense(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full bg-white border border-[#c5c6cd] rounded-xl pl-8 pr-4 py-2.5 text-sm font-bold text-[#191c1e] outline-none focus:border-[#091426]"
                    placeholder="যেমন: ১৫০০০"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#45474c] mb-2 font-label">
                  মোট খাওয়া মিলের সংখ্যা
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#75777d]">
                    <span className="material-symbols-outlined text-[18px]">restaurant</span>
                  </span>
                  <input
                    type="number"
                    value={calcMeals}
                    onChange={(e) => setCalcMeals(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full bg-white border border-[#c5c6cd] rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold text-[#191c1e] outline-none focus:border-[#091426]"
                    placeholder="যেমন: ৩০০"
                  />
                </div>
              </div>
            </div>

            {/* Calculated Result Box */}
            <div className="bg-[#091426] text-white p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#c5c6cd] block">আনুমানিক মিল রেট:</span>
                <p className="text-2xl sm:text-3xl font-black text-[#6cf8bb] font-mono leading-tight">
                  ৳ {toBengaliNumber(calculatedRate)} <span className="text-xs font-normal text-white">/প্রতি মিল</span>
                </p>
              </div>

              <div className="text-right text-xs text-[#c5c6cd] border-t sm:border-t-0 sm:border-l border-[#1e293b] pt-3 sm:pt-0 sm:pl-4">
                <p>৫০ মিল খেলে খরচ: <strong className="text-white font-mono">৳ {toBengaliNumber((parseFloat(calculatedRate) * 50).toFixed(0))}</strong></p>
                <p className="mt-1">৬০ মিল খেলে খরচ: <strong className="text-white font-mono">৳ {toBengaliNumber((parseFloat(calculatedRate) * 60).toFixed(0))}</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MESS RULES & GUIDELINES */}
      <section id="rules" className="py-16 bg-[#f7f9fb] border-b border-[#c5c6cd]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-wider text-[#006c49] uppercase bg-[#d8f8e8] px-3 py-1 rounded-full">
              শৃঙ্খলা ও নিয়মাবলী
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] mt-2">
              আমাদের মেসের আচরণবিধি ও নিয়মসমূহ
            </h2>
            <p className="text-sm text-[#5a5d62] mt-1.5">
              সুষ্ঠু ও সুন্দরভাবে মেস পরিচালনার স্বার্থে সকল সদস্যের জন্য প্রযোজ্য নিয়মাবলী
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd]">
              <div className="w-10 h-10 rounded-lg bg-[#eaf0f8] text-[#091426] flex items-center justify-center font-bold mb-3">
                ১
              </div>
              <h3 className="font-heading font-bold text-base text-[#191c1e] mb-2">
                মিল বন্ধের নিয়মাবলী
              </h3>
              <p className="text-xs text-[#45474c] leading-relaxed">
                সকালের মিল বন্ধ করতে আগের দিন রাত ১০টার মধ্যে এবং দুপুরের মিল সকাল ৯টার মধ্যে আপডেট বা ম্যানেজারকে অবগত করতে হবে।
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd]">
              <div className="w-10 h-10 rounded-lg bg-[#eaf0f8] text-[#091426] flex items-center justify-center font-bold mb-3">
                ২
              </div>
              <h3 className="font-heading font-bold text-base text-[#191c1e] mb-2">
                মাসিক অগ্রিম জমা ও পেমেন্ট
              </h3>
              <p className="text-xs text-[#45474c] leading-relaxed">
                প্রতি মাসের ১ থেকে ৫ তারিখের মধ্যে নির্ধারিত মেস ফান্ডের অগ্রিম টাকা (বাজার ও ফিক্সড চার্জ) ম্যানেজার বরাবর পরিশোধ করতে হবে।
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#c5c6cd]">
              <div className="w-10 h-10 rounded-lg bg-[#eaf0f8] text-[#091426] flex items-center justify-center font-bold mb-3">
                ৩
              </div>
              <h3 className="font-heading font-bold text-base text-[#191c1e] mb-2">
                বাজার দায়িত্ব ও সহায়তা
              </h3>
              <p className="text-xs text-[#45474c] leading-relaxed">
                রুটিন অনুযায়ী নির্ধারিত সদস্যরা বাজার করবেন এবং ভাউচার ও রসিদ তাৎক্ষণিকভাবে ম্যানেজারের কাছে বুঝিয়ে দিয়ে এন্ট্রি নিশ্চিত করবেন।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & MANAGER SECTION */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Manager Info */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-bold tracking-wider text-[#006c49] uppercase bg-[#d8f8e8] px-3 py-1 rounded-full">
                  ম্যানেজার ও হেল্পডেস্ক
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#091426] mt-2">
                  যেকোনো প্রয়োজনে যোগাযোগ করুন
                </h2>
                <p className="text-sm text-[#5a5d62] mt-1.5">
                  মেসে নতুন সিট বুকিং, বিল সংক্রান্ত সমস্যা বা অন্য যেকোনো তথ্যের জন্য আমাদের সাথে কথা বলুন।
                </p>
              </div>

              <div className="bg-[#f7f9fb] p-5 rounded-2xl border border-[#c5c6cd] space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#091426] text-white flex items-center justify-center font-bold text-sm">
                    M
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#191c1e]">মেস ম্যানেজার</h3>
                    <p className="text-xs text-[#75777d]">রুম নং: ১০১ • আমাদের মেস</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#e0e3e5] space-y-2 text-xs text-[#45474c]">
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#006c49]">phone</span>
                    <span>হটলাইন: ০১৭০০-০০০০০০</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#006c49]">mail</span>
                    <span>ইমেইল: mess.manager@example.com</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#006c49]">location_on</span>
                    <span>ঠিকানা: ঢাকা, বাংলাদেশ</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="lg:col-span-7 bg-[#f7f9fb] p-6 sm:p-8 rounded-2xl border border-[#c5c6cd]">
              <h3 className="font-heading font-bold text-lg text-[#091426] mb-1">
                মেস ম্যানেজারের কাছে বার্তা পাঠান
              </h3>
              <p className="text-xs text-[#75777d] mb-5">
                কোনো প্রশ্ন বা সিট সংক্রান্ত অনুসন্ধান থাকলে ফর্মটি পূরণ করুন
              </p>

              {contactSubmitted ? (
                <div className="p-4 bg-[#d8f8e8] border border-[#006c49]/30 text-[#006c49] rounded-xl text-sm font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>ধন্যবাদ! আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে।</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#45474c] mb-1.5 font-label">
                        আপনার নাম <span className="text-[#ba1a1a]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="আপনার পুরো নাম"
                        className="w-full bg-white border border-[#c5c6cd] rounded-xl px-3.5 py-2.5 text-sm text-[#191c1e] outline-none focus:border-[#091426]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#45474c] mb-1.5 font-label">
                        মোবাইল নম্বর
                      </label>
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="০১৭xxxxxxxx"
                        className="w-full bg-white border border-[#c5c6cd] rounded-xl px-3.5 py-2.5 text-sm text-[#191c1e] outline-none focus:border-[#091426]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#45474c] mb-1.5 font-label">
                      বার্তা বা অনুসন্ধানের বিষয় <span className="text-[#ba1a1a]">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="আপনার বার্তা বা প্রশ্ন লিখুন..."
                      className="w-full bg-white border border-[#c5c6cd] rounded-xl px-3.5 py-2.5 text-sm text-[#191c1e] outline-none focus:border-[#091426]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#091426] text-white hover:bg-[#15233c] active:scale-95 px-6 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
                  >
                    <span>বার্তা পাঠান</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="mt-auto bg-[#091426] text-white pt-10 pb-6 border-t border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1e293b]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-[#091426] flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[22px]">corporate_fare</span>
              </div>
              <div>
                <h4 className="font-heading font-bold text-lg text-white m-0">
                  {settings.messName || 'আমাদের মেস'}
                </h4>
                <p className="text-xs text-[#8590a6] m-0">স্মার্ট ডিজিটাল মেস ম্যানেজমেন্ট</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#c5c6cd]">
              <a href="#hero" className="hover:text-white transition-colors">হোম</a>
              <a href="#live-stats" className="hover:text-white transition-colors">আজকের হিসাব</a>
              <a href="#features" className="hover:text-white transition-colors">সুবিধাসমূহ</a>
              <a href="#rules" className="hover:text-white transition-colors">নিয়মাবলী</a>
              <a href="#contact" className="hover:text-white transition-colors">যোগাযোগ</a>
              {isLoggedIn ? (
                <button onClick={onGoToDashboard} className="text-[#6cf8bb] font-bold hover:underline cursor-pointer">
                  ড্যাশবোর্ড
                </button>
              ) : (
                <button onClick={onGoToLogin} className="text-[#6cf8bb] font-bold hover:underline cursor-pointer">
                  লগইন পোর্টাল
                </button>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8590a6]">
            <p>© {new Date().getFullYear()} {settings.messName || 'আমাদের মেস'}। সর্বস্বত্ব সংরক্ষিত।</p>
            <p className="flex items-center gap-1">
              <span>ডিজিটাল বাংলাদেশ • মেস ম্যানেজমেন্ট সিস্টেম</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

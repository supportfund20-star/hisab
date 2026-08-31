import React from 'react';
import { Member, NavigationTab } from '../types';
import { formatTaka, toBengaliNumber } from '../utils/bengaliUtils';

interface DashboardMemberProps {
  currentMember: Member;
  memberTotalMeals: number;
  memberTotalDeposits: number;
  memberEstimatedMealCost: number;
  memberBalance: number;
  calculatedMealRate: number;
  totalMessMeals: number;
  totalMarketExpense: number;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenDeposit: () => void;
}

export const DashboardMember: React.FC<DashboardMemberProps> = ({
  currentMember,
  memberTotalMeals,
  memberTotalDeposits,
  memberEstimatedMealCost,
  memberBalance,
  calculatedMealRate,
  totalMessMeals,
  totalMarketExpense,
  setActiveTab,
  onOpenDeposit,
}) => {
  const isPositiveBalance = memberBalance >= 0;

  return (
    <div id="member-dashboard-view" className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] m-0">
            স্বাগতম, {currentMember.name}
          </h2>
          <p className="text-[#45474c] text-sm md:text-base mt-1">
            আপনার চলতি মাসের হিসাব নিচে দেওয়া হলো।
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#f2f4f6] px-4 py-2 rounded-xl border border-[#c5c6cd]">
          <span className="material-symbols-outlined text-[#091426] text-[20px]">calendar_month</span>
          <span className="text-sm text-[#191c1e] font-bold">অক্টোবর ২০২৩</span>
        </div>
      </div>

      {/* 4 Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: My Total Meals */}
        <div 
          id="member-card-total-meals"
          className="bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#d8e3fb] opacity-40 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-sm font-semibold text-[#45474c] m-0">আমার মোট মিল</h3>
            <div className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[#8590a6] text-[20px]">restaurant</span>
            </div>
          </div>
          <div className="relative z-10">
            <span className="font-heading text-3xl font-bold text-[#191c1e] block">
              {toBengaliNumber(memberTotalMeals || 45)}
            </span>
            <span className="font-label text-xs text-[#006c49] flex items-center gap-1 mt-2 font-semibold">
              <span className="material-symbols-outlined text-[16px]">trending_up</span>
              গত মাসের চেয়ে ৫টি বেশি
            </span>
          </div>
        </div>

        {/* Card 2: My Total Deposit */}
        <div 
          id="member-card-total-deposits"
          className="bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#6cf8bb] opacity-20 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-sm font-semibold text-[#45474c] m-0">আমার জমা টাকা</h3>
            <div className="w-10 h-10 rounded-full bg-[#e0e3e5] flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[#191c1e] text-[20px]">account_balance_wallet</span>
            </div>
          </div>
          <div className="relative z-10">
            <span className="font-heading text-3xl font-bold text-[#191c1e] block">
              {formatTaka(memberTotalDeposits || 5000)}
            </span>
            <span className="font-label text-xs text-[#45474c] flex items-center gap-1 mt-2 font-medium">
              সর্বশেষ জমা: ১০ অক্টো
            </span>
          </div>
        </div>

        {/* Card 3: My Total Expense */}
        <div 
          id="member-card-total-expenses"
          className="bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#ffdad6] opacity-30 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-sm font-semibold text-[#45474c] m-0">আমার খরচ</h3>
            <div className="w-10 h-10 rounded-full bg-[#e0e3e5] flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[#191c1e] text-[20px]">shopping_cart</span>
            </div>
          </div>
          <div className="relative z-10">
            <span className="font-heading text-3xl font-bold text-[#191c1e] block">
              {formatTaka(memberEstimatedMealCost || 3800)}
            </span>
            <span className="font-label text-xs text-[#45474c] flex items-center gap-1 mt-2 font-medium">
              আনুমানিক খরচ
            </span>
          </div>
        </div>

        {/* Card 4: Balance (Green if positive, Red if negative) */}
        <div 
          id="member-card-balance"
          className={`border rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group ${
            isPositiveBalance 
              ? 'bg-[#6cf8bb] border-[#006c49] text-[#00714d]' 
              : 'bg-[#ffdad6] border-[#ba1a1a] text-[#93000a]'
          }`}
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white opacity-25 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-sm font-bold m-0">ব্যালেন্স</h3>
            <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]">savings</span>
            </div>
          </div>
          <div className="relative z-10">
            <span className="font-heading text-3xl font-bold block">
              {formatTaka(Math.abs(memberBalance || 1200))}
            </span>
            <span className="font-label text-xs font-bold flex items-center gap-1 mt-2">
              {isPositiveBalance ? 'পর্যাপ্ত ব্যালেন্স আছে' : 'বকেয়া রয়েছে (জমা দিন)'}
            </span>
          </div>
        </div>
      </div>

      {/* Stats & Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Meal Rate Card */}
        <div 
          id="card-current-meal-rate"
          className="lg:col-span-1 bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-xs flex flex-col justify-between"
        >
          <h3 className="font-heading text-lg font-bold text-[#191c1e] mb-4 border-b border-[#e0e3e5] pb-3">
            বর্তমান মিল রেট
          </h3>

          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative w-40 h-40 flex items-center justify-center rounded-full border-4 border-[#d8e3fb] border-t-[#091426] shadow-xs">
              <div className="text-center">
                <span className="font-heading text-2xl font-bold text-[#091426] block">
                  ৳ {toBengaliNumber((calculatedMealRate || 45.5).toFixed(2))}
                </span>
                <span className="font-label text-xs text-[#75777d] font-semibold">
                  প্রতি মিল
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e0e3e5] space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-[#45474c] font-medium">মোট মিল:</span>
              <span className="font-bold text-[#191c1e]">{toBengaliNumber(totalMessMeals || 320)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#45474c] font-medium">মোট বাজার:</span>
              <span className="font-bold text-[#191c1e]">{formatTaka(totalMarketExpense || 14560)}</span>
            </div>
          </div>
        </div>

        {/* Monthly Summary Card (Bento Style) */}
        <div 
          id="card-monthly-summary"
          className="lg:col-span-2 bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-xs flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-5 border-b border-[#e0e3e5] pb-3">
            <h3 className="font-heading text-lg font-bold text-[#191c1e] m-0">
              চলতি মাসের সামারি
            </h3>
            <button
              id="btn-view-detailed-summary"
              onClick={() => setActiveTab('reports')}
              className="text-[#091426] hover:bg-[#d8e3fb] px-3 py-1 rounded-full transition-colors font-label text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              বিস্তারিত দেখুন
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          {/* Bento Grid for Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Recent Meals Box */}
            <div className="bg-[#f7f9fb] p-4 rounded-xl border border-[#c5c6cd]">
              <h4 className="text-sm font-bold text-[#191c1e] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#091426] text-[18px]">history</span>
                সাম্প্রতিক মিল
              </h4>
              <ul className="space-y-3">
                <li className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#45474c]">আজ</span>
                  <div className="flex gap-1.5 font-medium">
                    <span className="px-2.5 py-1 bg-[#e6e8ea] text-[#191c1e] rounded-md">সকাল: ০.৫</span>
                    <span className="px-2.5 py-1 bg-[#e6e8ea] text-[#191c1e] rounded-md">দুপুর: ০.৫</span>
                  </div>
                </li>
                <li className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#45474c]">গতকাল</span>
                  <div className="flex gap-1.5 font-medium">
                    <span className="px-2.5 py-1 bg-[#e6e8ea] text-[#191c1e] rounded-md">সকাল: ০.৫</span>
                    <span className="px-2.5 py-1 bg-[#e6e8ea] text-[#191c1e] rounded-md">দুপুর: বন্ধ</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Next Deposit Alert Box */}
            <div className="bg-[#f7f9fb] p-4 rounded-xl border border-[#c5c6cd] flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-[#191c1e] mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#c88000] text-[18px]">notifications_active</span>
                  পরবর্তী জমা
                </h4>
                <p className="text-xs text-[#45474c] leading-relaxed m-0 font-medium">
                  {isPositiveBalance
                    ? 'আপনার ব্যালেন্স পর্যাপ্ত আছে। এই মুহূর্তে নতুন করে টাকা জমা দেওয়ার প্রয়োজন নেই।'
                    : 'আপনার অ্যাকাউন্ট ব্যালেন্স নেগেটিভে রয়েছে। দ্রুত মেস ফান্ডে টাকা জমা দিন।'}
                </p>
              </div>

              <div className="mt-4 bg-white border border-[#c5c6cd] rounded-lg p-2.5 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#006c49]">info</span>
                <p className="text-[11px] text-[#45474c] font-semibold m-0 leading-tight">
                  টাকা জমা দিলে মেস ম্যানেজার সিস্টেমে এন্ট্রি দিয়ে আপডেট করবেন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Member, ExpenseItem, DailyMealRecord, NavigationTab } from '../types';
import { formatTaka, toBengaliNumber, formatDateBengali } from '../utils/bengaliUtils';

interface DashboardAdminProps {
  members: Member[];
  expenses: ExpenseItem[];
  dailyMeals: DailyMealRecord[];
  totalMarketExpense: number;
  currentFundBalance: number;
  todayTotalMealCount: number;
  morningEaters: number;
  lunchEaters: number;
  dinnerEaters: number;
  dinnerOffCount: number;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenQuickAdd: () => void;
  onOpenAddMember?: () => void;
}

export const DashboardAdmin: React.FC<DashboardAdminProps> = ({
  members,
  expenses,
  totalMarketExpense,
  currentFundBalance,
  todayTotalMealCount,
  morningEaters,
  lunchEaters,
  dinnerEaters,
  dinnerOffCount,
  setActiveTab,
  onOpenQuickAdd,
  onOpenAddMember,
}) => {
  // Get recent 3 or 4 expenses
  const recentExpenses = expenses.slice(0, 4);

  return (
    <div id="admin-dashboard-view" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] m-0">
            ড্যাশবোর্ড ওভারভিউ
          </h2>
          <p className="text-[#45474c] text-sm md:text-base mt-1">
            আজকের আপডেট এবং মাসিক সারসংক্ষেপ
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onOpenAddMember && (
            <button
              id="btn-admin-add-member-header"
              onClick={onOpenAddMember}
              className="bg-[#d8e3fb] text-[#111c2d] hover:bg-[#c4d4f7] px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              সদস্য যোগ
            </button>
          )}
          <button
            id="btn-admin-quick-add-header"
            onClick={onOpenQuickAdd}
            className="bg-[#091426] text-white hover:bg-[#1e293b] px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            হিসাব যোগ
          </button>
        </div>
      </div>

      {/* Metrics 4-Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric Card 1: Total Members */}
        <div 
          id="metric-total-members"
          className="bg-white border border-[#e0e3e5] rounded-xl p-5 flex flex-col justify-between hover:bg-[#f7f9fb] transition-colors shadow-xs group relative"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#45474c] font-label text-xs uppercase tracking-wider font-semibold">
              মোট সদস্য
            </span>
            <div className="bg-[#d8e3fb] text-[#111c2d] p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">groups</span>
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-bold text-[#091426]">
                {toBengaliNumber(members.length)}
              </span>
              <span className="text-[#45474c] text-sm font-medium">জন</span>
            </div>
            {onOpenAddMember ? (
              <button
                onClick={onOpenAddMember}
                className="text-xs font-bold text-[#006c49] bg-[#6cf8bb]/20 hover:bg-[#6cf8bb]/40 px-2 py-1 rounded-lg transition-colors flex items-center gap-0.5 cursor-pointer"
                title="নতুন সদস্য যোগ করুন"
              >
                <span className="material-symbols-outlined text-[14px]">add</span>
                যোগ
              </button>
            ) : (
              <button
                onClick={() => setActiveTab('settings')}
                className="text-xs font-bold text-[#006c49] bg-[#6cf8bb]/20 hover:bg-[#6cf8bb]/40 px-2 py-1 rounded-lg transition-colors flex items-center gap-0.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">settings</span>
                ম্যানেজ
              </button>
            )}
          </div>
        </div>

        {/* Metric Card 2: Today's Meals */}
        <div 
          id="metric-today-meals"
          className="bg-white border border-[#e0e3e5] rounded-xl p-5 flex flex-col justify-between hover:bg-[#f7f9fb] transition-colors shadow-xs"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#45474c] font-label text-xs uppercase tracking-wider font-semibold">
              আজকের মিল
            </span>
            <div className="bg-[#6cf8bb] text-[#00714d] p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">restaurant_menu</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-bold text-[#091426]">
              {toBengaliNumber(todayTotalMealCount || 24)}
            </span>
            <span className="text-[#45474c] text-sm font-medium">টি</span>
          </div>
        </div>

        {/* Metric Card 3: Monthly Market Expenses */}
        <div 
          id="metric-month-expense"
          className="bg-white border border-[#e0e3e5] rounded-xl p-5 flex flex-col justify-between hover:bg-[#f7f9fb] transition-colors shadow-xs"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#45474c] font-label text-xs uppercase tracking-wider font-semibold">
              চলতি মাসের বাজার
            </span>
            <div className="bg-[#ffdad6] text-[#93000a] p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-heading text-3xl font-bold text-[#091426]">
              {formatTaka(totalMarketExpense || 12500)}
            </span>
          </div>
        </div>

        {/* Metric Card 4: Current Fund Balance */}
        <div 
          id="metric-current-fund"
          className="bg-white border border-[#e0e3e5] rounded-xl p-5 flex flex-col justify-between hover:bg-[#f7f9fb] transition-colors shadow-xs"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#45474c] font-label text-xs uppercase tracking-wider font-semibold">
              বর্তমান তহবিল
            </span>
            <div className="bg-[#006c49] text-white p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-heading text-3xl font-bold text-[#006c49]">
              {formatTaka(currentFundBalance || 5400)}
            </span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section: Recent Market Expenses (Spans 2 columns) */}
        <div 
          id="section-recent-market-expenses"
          className="lg:col-span-2 bg-white border border-[#e0e3e5] rounded-xl flex flex-col overflow-hidden shadow-xs"
        >
          <div className="p-4 md:p-5 border-b border-[#e0e3e5] flex justify-between items-center bg-[#f7f9fb]">
            <h3 className="font-heading font-bold text-[#191c1e] text-base md:text-lg m-0 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#091426] text-[20px]">receipt_long</span>
              সাম্প্রতিক বাজার খরচের তালিকা
            </h3>
            <button 
              id="btn-view-all-expenses"
              onClick={() => setActiveTab('expenses')}
              className="text-[#091426] hover:bg-[#d8e3fb] hover:text-[#111c2d] px-3 py-1 rounded-full transition-colors text-xs md:text-sm font-semibold cursor-pointer"
            >
              সব দেখুন
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#f2f4f6] text-[#45474c] font-label text-xs border-b border-[#e0e3e5]">
                  <th className="py-3 px-4 font-semibold">তারিখ</th>
                  <th className="py-3 px-4 font-semibold">বিবরণ</th>
                  <th className="py-3 px-4 font-semibold text-right">পরিমাণ</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-[#f2f4f6]">
                {recentExpenses.map((exp) => {
                  return (
                    <tr key={exp.id} className="hover:bg-[#f7f9fb] transition-colors">
                      <td className="py-3.5 px-4 text-[#191c1e] whitespace-nowrap">
                        {formatDateBengali(exp.date)}
                      </td>
                      <td className="py-3.5 px-4 text-[#45474c] max-w-[200px] truncate font-medium">
                        {exp.description}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#191c1e]">
                        {formatTaka(exp.amount)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section: Today's Meal Status Summary */}
        <div 
          id="section-today-meal-status"
          className="bg-white border border-[#e0e3e5] rounded-xl flex flex-col overflow-hidden shadow-xs"
        >
          <div className="p-4 md:p-5 border-b border-[#e0e3e5] bg-[#f7f9fb] flex justify-between items-center">
            <h3 className="font-heading font-bold text-[#191c1e] text-base md:text-lg m-0 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#091426] text-[20px]">restaurant</span>
              আজকের মিল স্ট্যাটাস
            </h3>
            <button
              onClick={() => setActiveTab('meals')}
              className="text-xs font-semibold text-[#006c49] hover:underline"
            >
              ম্যানেজ
            </button>
          </div>

          <div className="p-4 md:p-5 flex-1 flex flex-col gap-3.5 justify-center">
            {/* Status Item: Morning */}
            <div className="flex items-center justify-between p-3.5 bg-[#f2f4f6] rounded-xl hover:bg-[#e6e8ea] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#d8e3fb] text-[#111c2d] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[18px]">wb_sunny</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#191c1e] m-0">সকালের মিল</p>
                  <p className="text-xs text-[#45474c] m-0 font-medium">
                    {toBengaliNumber(morningEaters || 8)} জন খাবে
                  </p>
                </div>
              </div>
              <span className="bg-[#6cf8bb] text-[#00714d] px-3 py-1 rounded-full text-xs font-bold shadow-xs">
                {morningEaters > 0 ? 'চালু আছে' : 'বন্ধ'}
              </span>
            </div>

            {/* Status Item: Lunch */}
            <div className="flex items-center justify-between p-3.5 bg-[#f2f4f6] rounded-xl hover:bg-[#e6e8ea] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#d8e3fb] text-[#111c2d] flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-[18px]">restaurant</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#191c1e] m-0">দুপুরের মিল</p>
                  <p className="text-xs text-[#45474c] m-0 font-medium">
                    {toBengaliNumber(lunchEaters || 12)} জন খাবে
                  </p>
                </div>
              </div>
              <span className="bg-[#6cf8bb] text-[#00714d] px-3 py-1 rounded-full text-xs font-bold shadow-xs">
                {lunchEaters > 0 ? 'চালু আছে' : 'বন্ধ'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

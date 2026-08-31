import React from 'react';
import { Member, ExpenseItem, PaymentRecord, DailyMealRecord, MessSettings } from '../types';
import { formatTaka, toBengaliNumber } from '../utils/bengaliUtils';

interface ReportsViewProps {
  members: Member[];
  expenses: ExpenseItem[];
  payments: PaymentRecord[];
  dailyMeals: DailyMealRecord[];
  settings: MessSettings;
  calculatedMealRate: number;
  totalMarketExpense: number;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  members,
  expenses,
  payments,
  dailyMeals,
  settings,
  calculatedMealRate,
  totalMarketExpense,
}) => {
  // Fixed costs per member
  const totalFixedCosts = settings.fixedCosts.reduce((sum, item) => sum + item.amount, 0);
  const fixedCostPerMember = members.length > 0 ? Math.round(totalFixedCosts / members.length) : 0;

  // Calculate detailed summary per member
  const memberSummaries = members.map((member) => {
    const mMeals = dailyMeals.filter((d) => d.memberId === member.id);
    const totalMeals = mMeals.reduce((sum, m) => sum + m.morning + m.lunch + m.dinner, 0) || (member.status === 'active' ? 25 : 0);
    const mealCost = Math.round(totalMeals * calculatedMealRate);
    const totalIndividualCost = mealCost + (member.status === 'active' ? fixedCostPerMember : 0);

    const totalDeposit = payments
      .filter((p) => p.memberId === member.id)
      .reduce((sum, p) => sum + p.amount, 0);

    const netBalance = totalDeposit - totalIndividualCost;

    return {
      member,
      totalMeals,
      mealCost,
      fixedCost: member.status === 'active' ? fixedCostPerMember : 0,
      totalIndividualCost,
      totalDeposit,
      netBalance,
    };
  });

  const grandTotalMeals = memberSummaries.reduce((sum, s) => sum + s.totalMeals, 0);
  const grandTotalDeposits = memberSummaries.reduce((sum, s) => sum + s.totalDeposit, 0);
  const grandTotalCosts = memberSummaries.reduce((sum, s) => sum + s.totalIndividualCost, 0);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const header = 'নাম,রুম,মোট মিল,মিল খরচ,অন্যান্য খরচ,মোট খরচ,মোট জমা,ব্যালেন্স\n';
    const rows = memberSummaries
      .map(
        (s) =>
          `"${s.member.name}","${s.member.room}",${s.totalMeals},${s.mealCost},${s.fixedCost},${s.totalIndividualCost},${s.totalDeposit},${s.netBalance}`
      )
      .join('\n');
    const blob = new Blob([`\uFEFF${header}${rows}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Amader_Mess_Report_${settings.currentMonth.replace(/\s+/g, '_')}.csv`;
    a.click();
  };

  return (
    <div id="monthly-report-view" className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] tracking-tight mb-1">
            মাসিক ফাইনাল ব্যালেন্স শিট
          </h1>
          <p className="text-[#45474c] text-sm md:text-base">
            মাস: <span className="font-bold text-[#191c1e]">{settings.currentMonth}</span> • মোট মিল রেট:{' '}
            <span className="font-bold text-[#006c49]">৳ {toBengaliNumber(calculatedMealRate.toFixed(2))}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExportCSV}
            className="bg-[#f2f4f6] text-[#191c1e] border border-[#c5c6cd] hover:bg-[#e6e8ea] transition-all px-4 py-2 rounded-lg font-bold text-xs md:text-sm flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">table_view</span>
            CSV এক্সপোর্ট
          </button>
          <button
            onClick={handlePrint}
            className="bg-[#091426] text-white hover:bg-[#1e293b] transition-all px-4 py-2 rounded-lg font-bold text-xs md:text-sm flex items-center gap-2 shadow-xs cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            প্রিন্ট / PDF
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#c5c6cd] shadow-xs">
          <p className="text-xs text-[#75777d] font-semibold mb-1">মোট বাজার খরচ</p>
          <p className="font-heading text-xl font-bold text-[#191c1e]">{formatTaka(totalMarketExpense)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#c5c6cd] shadow-xs">
          <p className="text-xs text-[#75777d] font-semibold mb-1">স্থির ইউটিলিটি খরচ (খালা+গ্যাস+ওয়াইফাই)</p>
          <p className="font-heading text-xl font-bold text-[#191c1e]">{formatTaka(totalFixedCosts)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#c5c6cd] shadow-xs">
          <p className="text-xs text-[#75777d] font-semibold mb-1">মোট জমা ফান্ড</p>
          <p className="font-heading text-xl font-bold text-[#006c49]">{formatTaka(grandTotalDeposits)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#c5c6cd] shadow-xs">
          <p className="text-xs text-[#75777d] font-semibold mb-1">হিসাবকৃত মিল রেট</p>
          <p className="font-heading text-xl font-bold text-[#091426]">৳ {toBengaliNumber(calculatedMealRate.toFixed(2))}</p>
        </div>
      </div>

      {/* Member Master Breakdown Table */}
      <div className="bg-white rounded-xl border border-[#c5c6cd] shadow-xs overflow-hidden">
        <div className="p-4 md:p-5 border-b border-[#c5c6cd] bg-[#f7f9fb] flex justify-between items-center">
          <h2 className="font-heading text-lg font-bold text-[#191c1e] m-0">
            সদস্যভিত্তিক হিসাব বিবরণী
          </h2>
          <span className="text-xs font-semibold text-[#75777d]">
            মোট সদস্য: {toBengaliNumber(members.length)} জন
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#f2f4f6] text-[#45474c] font-label text-xs font-semibold border-b border-[#c5c6cd]">
                <th className="p-3.5">সদস্য</th>
                <th className="p-3.5 text-center">মোট মিল</th>
                <th className="p-3.5 text-right">মিল খরচ (৳)</th>
                <th className="p-3.5 text-right">অন্যান্য খরচ (৳)</th>
                <th className="p-3.5 text-right font-bold">মোট খরচ (৳)</th>
                <th className="p-3.5 text-right">মোট জমা (৳)</th>
                <th className="p-3.5 text-right font-bold">ফাইনাল ব্যালেন্স (৳)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6cd]/50 text-sm">
              {memberSummaries.map((item) => {
                const isRefund = item.netBalance >= 0;

                return (
                  <tr key={item.member.id} className="hover:bg-[#f7f9fb] transition-colors">
                    <td className="p-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full ${item.member.avatarColor} flex items-center justify-center font-bold text-xs`}>
                          {item.member.initial}
                        </div>
                        <div>
                          <p className="font-bold text-[#191c1e] m-0">{item.member.name}</p>
                          <p className="text-[11px] text-[#75777d] m-0">{item.member.room}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 text-center font-bold">
                      {toBengaliNumber(item.totalMeals)}
                    </td>
                    <td className="p-3.5 text-right font-mono text-[#191c1e]">
                      ৳ {toBengaliNumber(item.mealCost)}
                    </td>
                    <td className="p-3.5 text-right font-mono text-[#75777d]">
                      ৳ {toBengaliNumber(item.fixedCost)}
                    </td>
                    <td className="p-3.5 text-right font-mono font-bold text-[#191c1e]">
                      ৳ {toBengaliNumber(item.totalIndividualCost)}
                    </td>
                    <td className="p-3.5 text-right font-mono text-[#006c49] font-bold">
                      ৳ {toBengaliNumber(item.totalDeposit)}
                    </td>
                    <td className="p-3.5 text-right font-mono font-bold whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                          isRefund
                            ? 'bg-[#6cf8bb]/30 text-[#00714d]'
                            : 'bg-[#ffdad6] text-[#93000a]'
                        }`}
                      >
                        {isRefund ? `+৳ ${toBengaliNumber(item.netBalance)} (ফেরত)` : `-৳ ${toBengaliNumber(Math.abs(item.netBalance))} (দেনা)`}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            {/* Grand Total Footer */}
            <tfoot className="bg-[#f2f4f6] font-bold border-t-2 border-[#c5c6cd] text-sm">
              <tr>
                <td className="p-3.5">সর্বমোট</td>
                <td className="p-3.5 text-center">{toBengaliNumber(grandTotalMeals)}</td>
                <td className="p-3.5 text-right">৳ {toBengaliNumber(totalMarketExpense)}</td>
                <td className="p-3.5 text-right">৳ {toBengaliNumber(totalFixedCosts)}</td>
                <td className="p-3.5 text-right text-[#091426]">৳ {toBengaliNumber(grandTotalCosts)}</td>
                <td className="p-3.5 text-right text-[#006c49]">৳ {toBengaliNumber(grandTotalDeposits)}</td>
                <td className="p-3.5 text-right text-[#091426]">
                  ৳ {toBengaliNumber(grandTotalDeposits - grandTotalCosts)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

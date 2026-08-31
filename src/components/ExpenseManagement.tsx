import React, { useState } from 'react';
import { Member, ExpenseItem, PaymentRecord, NavigationTab, ViewRole } from '../types';
import { formatTaka, formatShortDateBengali, toBengaliNumber } from '../utils/bengaliUtils';

interface ExpenseManagementProps {
  members: Member[];
  expenses: ExpenseItem[];
  payments: PaymentRecord[];
  onAddExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
  onAddPayment: (item: Omit<PaymentRecord, 'id'>) => void;
  onOpenFilter: () => void;
  setActiveTab: (tab: NavigationTab) => void;
  viewRole?: ViewRole;
}

export const ExpenseManagement: React.FC<ExpenseManagementProps> = ({
  members,
  expenses,
  payments,
  onAddExpense,
  onDeleteExpense,
  onAddPayment,
  onOpenFilter,
  setActiveTab,
  viewRole = 'admin',
}) => {
  // New Expense Form State
  const [expDate, setExpDate] = useState('2024-05-20');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedTags, setSelectedTags] = useState<('সকাল' | 'দুপুর' | 'রাত')[]>(['সকাল', 'দুপুর']);

  // New Payment Deposit Form State
  const [payDate] = useState('2024-05-20');
  const [payMemberId, setPayMemberId] = useState(members[0]?.id || 'm1');
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState<'ক্যাশ' | 'বিকাশ' | 'ব্যাংক' | 'নগদ'>('ক্যাশ');

  // List View Filter
  const [timeFilter, setTimeFilter] = useState<'week' | 'month'>('week');

  const toggleTag = (tag: 'সকাল' | 'দুপুর' | 'রাত') => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !amount || Number(amount) <= 0) {
      alert('অনুগ্রহ করে আইটেম বিবরণ এবং সঠিক টাকার পরিমাণ লিখুন।');
      return;
    }

    onAddExpense({
      date: expDate,
      description: description.trim(),
      amount: parseFloat(amount),
      mealTags: selectedTags.length > 0 ? selectedTags : ['দুপুর'],
      category: 'দৈনিক বাজার',
    });

    setDescription('');
    setAmount('');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payAmount || Number(payAmount) <= 0) {
      alert('অনুগ্রহ করে সঠিক জমার পরিমাণ লিখুন।');
      return;
    }

    onAddPayment({
      date: payDate,
      memberId: payMemberId,
      amount: parseFloat(payAmount),
      method: payMethod,
      note: 'অগ্রিম জমা',
      status: 'অনুমোদিত',
    });

    setPayAmount('');
  };

  // Filter expenses based on tab (Week vs Month)
  const displayExpenses = timeFilter === 'week' ? expenses.slice(0, 5) : expenses;
  const listTotalExpense = displayExpenses.reduce((sum, item) => sum + item.amount, 0);

  // Helper to calculate a member's net balance for the select dropdown
  const getMemberBalanceText = (memberId: string) => {
    const totalDep = payments
      .filter((p) => p.memberId === memberId)
      .reduce((sum, p) => sum + p.amount, 0);
    const balance = totalDep - 3800; // estimated
    return balance >= 0 ? `৳${balance}` : `-৳${Math.abs(balance)}`;
  };

  return (
    <div id="expense-management-view" className="space-y-6">
      {/* View Role Notice Banner if Member */}
      {viewRole === 'member' && (
        <div className="bg-[#d8e3fb]/60 border border-[#b6c7ea] rounded-xl p-3.5 flex items-center gap-3 text-xs md:text-sm text-[#111c2d]">
          <span className="material-symbols-outlined text-[#091426] text-[22px]">visibility</span>
          <div>
            <p className="font-bold m-0 text-[#091426]">সদস্য ভিউ মোড (রিড-অনলি)</p>
            <p className="text-[#45474c] m-0 text-xs mt-0.5">
              আপনি মেসের বাজার খরচের সম্পূর্ণ তালিকা ও বিবরণ দেখতে পাচ্ছেন। নতুন খরচ যোগ বা ডিলিট কেবল অ্যাডমিন করতে পারেন।
            </p>
          </div>
        </div>
      )}

      {/* Top Header Section */}
      <div className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] tracking-tight mb-1">
            বাজার খরচ ও পেমেন্ট
          </h1>
          <p className="text-[#45474c] text-sm md:text-base">
            {viewRole === 'admin' ? 'দৈনন্দিন বাজারের হিসাব এবং সদস্যদের পেমেন্ট ম্যানেজমেন্ট।' : 'দৈনন্দিন মেস বাজার খরচের তালিকা।'}
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            id="btn-filter-expenses"
            onClick={onOpenFilter}
            className="flex-1 md:flex-none bg-[#e6e8ea] text-[#191c1e] hover:bg-[#c5c6cd] transition-colors px-4 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 text-sm cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            ফিল্টার
          </button>
          <button
            id="btn-export-report-from-expenses"
            onClick={() => setActiveTab('reports')}
            className="flex-1 md:flex-none bg-[#006c49] text-white hover:bg-[#005236] transition-colors px-4 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-xs text-sm cursor-pointer active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            রিপোর্ট
          </button>
        </div>
      </div>

      {/* Main Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Forms (5 cols) - Admin Only */}
        {viewRole === 'admin' && (
          <div className="lg:col-span-5 space-y-6">
            {/* Expense Entry Form Card */}
            <div 
              id="card-new-expense-form"
              className="bg-white rounded-xl border border-[#c5c6cd] p-5 md:p-6 shadow-xs relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#091426]"></div>
              <h2 className="font-heading text-lg md:text-xl font-bold text-[#191c1e] mb-5 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#091426]">add_shopping_cart</span>
                নতুন খরচ যোগ করুন
              </h2>

              <form onSubmit={handleExpenseSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    তারিখ <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <input
                    id="input-expense-date"
                    type="date"
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] focus:border-[#091426] focus:ring-1 focus:ring-[#091426] outline-none transition-all font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    আইটেম বিবরণ <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <input
                    id="input-expense-description"
                    type="text"
                    placeholder="যেমন: চাল, ডাল, সবজি"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] focus:border-[#091426] focus:ring-1 focus:ring-[#091426] outline-none transition-all font-medium"
                    required
                  />
                </div>

                {/* Meal tags selector */}
                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    মিলের সময়সূচি (ট্যাগ)
                  </label>
                  <div className="flex gap-2">
                    {(['সকাল', 'দুপুর', 'রাত'] as const).map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 text-xs rounded-full font-medium transition-all ${
                            isSelected
                              ? 'bg-[#d8e3fb] text-[#111c2d] ring-1 ring-[#091426]'
                              : 'bg-[#f2f4f6] text-[#75777d] hover:bg-[#e0e3e5]'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    পরিমাণ (৳) <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-[#45474c] font-bold">৳</span>
                    <input
                      id="input-expense-amount"
                      type="number"
                      step="any"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg pl-8 pr-4 py-2 text-sm text-[#191c1e] focus:border-[#091426] focus:ring-1 focus:ring-[#091426] outline-none transition-all font-bold font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="btn-submit-expense"
                    type="submit"
                    className="w-full bg-[#091426] text-white hover:bg-[#1e293b] active:scale-[0.98] transition-all rounded-lg py-2.5 font-bold shadow-xs cursor-pointer text-sm"
                  >
                    খরচ সংরক্ষণ করুন
                  </button>
                </div>
              </form>
            </div>

            {/* Payment Entry Form Card */}
            <div 
              id="card-advance-payment-form"
              className="bg-white rounded-xl border border-[#c5c6cd] p-5 md:p-6 shadow-xs relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#006c49]"></div>
              <h2 className="font-heading text-lg md:text-xl font-bold text-[#191c1e] mb-5 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006c49]">payments</span>
                অ্যাডভান্স পেমেন্ট এন্ট্রি
              </h2>

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    সদস্য <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <select
                    id="select-payment-member"
                    value={payMemberId}
                    onChange={(e) => setPayMemberId(e.target.value)}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3.5 py-2 text-sm text-[#191c1e] focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all font-medium"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.room}) - ব্যালেন্স: {getMemberBalanceText(m.id)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    জমার পরিমাণ (৳) <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-[#45474c] font-bold">৳</span>
                    <input
                      id="input-payment-amount"
                      type="number"
                      step="any"
                      placeholder="0.00"
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg pl-8 pr-4 py-2 text-sm text-[#191c1e] focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all font-bold font-mono"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    পেমেন্ট মেথড
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['ক্যাশ', 'বিকাশ', 'ব্যাংক'] as const).map((method) => {
                      const isChecked = payMethod === method;
                      return (
                        <button
                          type="button"
                          key={method}
                          onClick={() => setPayMethod(method)}
                          className={`text-center py-2 border rounded-lg text-xs font-bold transition-all ${
                            isChecked
                              ? 'bg-[#6cf8bb] text-[#00714d] border-[#006c49] shadow-xs'
                              : 'border-[#c5c6cd] text-[#45474c] hover:bg-[#f2f4f6]'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="btn-submit-payment"
                    type="submit"
                    className="w-full bg-[#006c49] text-white hover:bg-[#005236] active:scale-[0.98] transition-all rounded-lg py-2.5 font-bold shadow-xs cursor-pointer text-sm"
                  >
                    টাকা জমা করুন
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Right Column: Expense List (Takes full 12 cols if member, 7 cols if admin) */}
        <div 
          id="card-recent-expenses-list"
          className={`${
            viewRole === 'admin' ? 'lg:col-span-7' : 'lg:col-span-12'
          } bg-white rounded-xl border border-[#c5c6cd] shadow-xs flex flex-col min-h-[600px] overflow-hidden`}
        >
          {/* Header with week/month tabs */}
          <div className="p-4 md:p-5 border-b border-[#c5c6cd] flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-[#f7f9fb]">
            <h2 className="font-heading text-lg md:text-xl font-bold text-[#191c1e] flex items-center gap-2 m-0">
              <span className="material-symbols-outlined text-[#45474c]">list_alt</span>
              সাম্প্রতিক খরচের তালিকা
            </h2>
            <div className="flex bg-[#f2f4f6] rounded-lg p-1 border border-[#c5c6cd] self-start sm:self-auto">
              <button
                id="tab-filter-week"
                onClick={() => setTimeFilter('week')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  timeFilter === 'week'
                    ? 'bg-white shadow-xs text-[#191c1e]'
                    : 'text-[#45474c] hover:text-[#191c1e]'
                }`}
              >
                এই সপ্তাহ
              </button>
              <button
                id="tab-filter-month"
                onClick={() => setTimeFilter('month')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  timeFilter === 'month'
                    ? 'bg-white shadow-xs text-[#191c1e]'
                    : 'text-[#45474c] hover:text-[#191c1e]'
                }`}
              >
                এই মাস
              </button>
            </div>
          </div>

          {/* Table container */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#f2f4f6] text-[#45474c] font-label text-xs font-semibold border-b border-[#c5c6cd]">
                  <th className="p-4 w-28">তারিখ</th>
                  <th className="p-4">বিবরণ</th>
                  <th className="p-4 text-right w-36">পরিমাণ (৳)</th>
                  {viewRole === 'admin' && <th className="p-4 text-center w-16">একশন</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c5c6cd]/50 text-sm">
                {displayExpenses.map((exp, idx) => {
                  const isZebra = idx % 2 === 1;

                  return (
                    <tr 
                      key={exp.id}
                      className={`hover:bg-[#f2f4f6]/60 transition-colors group ${
                        isZebra ? 'bg-[#f7f9fb]' : 'bg-white'
                      }`}
                    >
                      <td className="p-4 text-[#45474c] whitespace-nowrap font-medium">
                        {formatShortDateBengali(exp.date)}
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-[#191c1e]">{exp.description}</div>
                        <div className="flex gap-1.5 mt-1">
                          {exp.mealTags?.map((tag) => (
                            <span
                              key={tag}
                              className="inline-block px-2 py-0.5 bg-[#d8e3fb] text-[#111c2d] text-[11px] rounded-full font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-[#191c1e] whitespace-nowrap">
                        ৳ {toBengaliNumber(exp.amount.toFixed(2))}
                      </td>
                      {viewRole === 'admin' && (
                        <td className="p-4 text-center">
                          <button
                            onClick={() => onDeleteExpense(exp.id)}
                            className="text-[#75777d] hover:text-[#ba1a1a] p-1 rounded-md transition-colors opacity-60 group-hover:opacity-100 cursor-pointer"
                            title="মুছে ফেলুন"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer Summary */}
          <div className="bg-[#f2f4f6] border-t border-[#c5c6cd] p-4 md:p-5 flex justify-between items-center mt-auto">
            <div className="text-[#45474c] font-medium text-sm md:text-base">
              {timeFilter === 'week' ? 'এই সপ্তাহের মোট খরচ:' : 'চলতি মাসের মোট খরচ:'}
            </div>
            <div className="font-heading text-xl md:text-2xl font-bold text-[#091426] font-mono">
              ৳ {toBengaliNumber(listTotalExpense.toFixed(2))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

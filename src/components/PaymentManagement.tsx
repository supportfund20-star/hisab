import React, { useState } from 'react';
import { Member, PaymentRecord, ViewRole } from '../types';
import { formatTaka, formatShortDateBengali, toBengaliNumber } from '../utils/bengaliUtils';

interface PaymentManagementProps {
  members: Member[];
  payments: PaymentRecord[];
  onAddPayment: (payment: Omit<PaymentRecord, 'id'>) => void;
  onOpenQuickAdd: () => void;
  viewRole?: ViewRole;
}

export const PaymentManagement: React.FC<PaymentManagementProps> = ({
  members,
  payments,
  onAddPayment,
  viewRole = 'admin',
}) => {
  const [selectedMemberId, setSelectedMemberId] = useState(members[0]?.id || 'm1');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'ক্যাশ' | 'বিকাশ' | 'ব্যাংক' | 'নগদ'>('বিকাশ');
  const [note, setNote] = useState('');
  const [date, setDate] = useState('2023-10-15');

  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      alert('সঠিক টাকার পরিমাণ লিখুন।');
      return;
    }

    onAddPayment({
      date,
      memberId: selectedMemberId,
      amount: parseFloat(amount),
      method,
      note: note.trim() || 'মাসিক জমা',
      status: 'অনুমোদিত',
    });

    setAmount('');
    setNote('');
  };

  return (
    <div id="payments-management-view" className="space-y-6">
      {/* View Role Notice Banner if Member */}
      {viewRole === 'member' && (
        <div className="bg-[#d8e3fb]/60 border border-[#b6c7ea] rounded-xl p-3.5 flex items-center gap-3 text-xs md:text-sm text-[#111c2d]">
          <span className="material-symbols-outlined text-[#091426] text-[22px]">visibility</span>
          <div>
            <p className="font-bold m-0 text-[#091426]">সদস্য ভিউ মোড (রিড-অনলি)</p>
            <p className="text-[#45474c] m-0 text-xs mt-0.5">
              সকল সদস্যের জমা ও পেমেন্ট ট্রানজেকশনের তালিকা প্রদর্শিত হচ্ছে। নতুন জমা এন্ট্রি দেওয়ার ক্ষমতা কেবলমাত্র অ্যাডমিনের রয়েছে।
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] tracking-tight mb-1">
            পেমেন্ট ও জমা ট্র্যাকিং
          </h1>
          <p className="text-[#45474c] text-sm md:text-base">
            সদস্যদের অগ্রিম জমা, ক্যাশ এবং অনলাইন ট্রানজেকশনের সম্পূর্ণ তালিকা।
          </p>
        </div>
        <div className="bg-[#6cf8bb]/30 border border-[#006c49] text-[#00714d] px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">savings</span>
          <span>মোট জমা সংগ্রহ: {formatTaka(totalCollected)}</span>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form (4 cols) - Admin only */}
        {viewRole === 'admin' && (
          <div className="lg:col-span-4 bg-white rounded-xl border border-[#c5c6cd] p-5 shadow-xs">
            <h2 className="font-heading text-lg font-bold text-[#191c1e] mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#006c49]">add_card</span>
              নতুন জমা এন্ট্রি
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">তারিখ</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-sm text-[#191c1e] outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">সদস্য</label>
                <select
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-sm text-[#191c1e] outline-none"
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.room})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">জমার পরিমাণ (৳)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-[#45474c] font-bold">৳</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg pl-8 pr-3 py-2 text-sm text-[#191c1e] font-bold font-mono outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">পেমেন্ট মেথড</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['ক্যাশ', 'বিকাশ', 'নগদ', 'ব্যাংক'] as const).map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setMethod(m)}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                        method === m
                          ? 'bg-[#6cf8bb] text-[#00714d] border-[#006c49]'
                          : 'border-[#c5c6cd] text-[#45474c] hover:bg-[#f2f4f6]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">নোট বা রেফারেন্স</label>
                <input
                  type="text"
                  placeholder="যেমন: অক্টোবর মাসের ১ম কিস্তি"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-sm text-[#191c1e] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#006c49] text-white py-2.5 rounded-lg font-bold text-sm hover:bg-[#005236] transition-all shadow-xs cursor-pointer"
              >
                টাকা জমা সেভ করুন
              </button>
            </form>
          </div>
        )}

        {/* Right Table (Full 12 cols if member, 8 cols if admin) */}
        <div className={`${viewRole === 'admin' ? 'lg:col-span-8' : 'lg:col-span-12'} bg-white rounded-xl border border-[#c5c6cd] shadow-xs overflow-hidden`}>
          <div className="p-4 md:p-5 border-b border-[#c5c6cd] bg-[#f7f9fb] flex justify-between items-center">
            <h2 className="font-heading text-lg font-bold text-[#191c1e] m-0">
              জমা ট্রানজেকশন হিস্টোরি
            </h2>
            <span className="text-xs bg-[#d8e3fb] text-[#111c2d] px-2.5 py-1 rounded-full font-semibold">
              {toBengaliNumber(payments.length)} টি এন্ট্রি
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[550px]">
              <thead>
                <tr className="bg-[#f2f4f6] text-[#45474c] font-label text-xs font-semibold border-b border-[#c5c6cd]">
                  <th className="p-3.5">তারিখ</th>
                  <th className="p-3.5">সদস্য</th>
                  <th className="p-3.5">মেথড ও বিবরণ</th>
                  <th className="p-3.5 text-right">পরিমাণ</th>
                  <th className="p-3.5 text-center">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c5c6cd]/50 text-sm">
                {payments.map((pay) => {
                  const member = members.find((m) => m.id === pay.memberId) || {
                    name: 'সদস্য',
                    initial: 'স',
                    avatarColor: 'bg-[#d8e3fb] text-[#111c2d]',
                  };

                  return (
                    <tr key={pay.id} className="hover:bg-[#f7f9fb] transition-colors">
                      <td className="p-3.5 text-[#45474c] whitespace-nowrap font-medium">
                        {formatShortDateBengali(pay.date)}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-full ${member.avatarColor} flex items-center justify-center font-bold text-xs`}>
                            {member.initial}
                          </div>
                          <span className="text-[#191c1e] font-semibold">{member.name}</span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="inline-block px-2 py-0.5 bg-[#f2f4f6] border border-[#c5c6cd] text-[11px] rounded-md font-bold text-[#191c1e] mr-2">
                          {pay.method}
                        </span>
                        <span className="text-xs text-[#75777d]">{pay.note || 'অগ্রিম জমা'}</span>
                      </td>
                      <td className="p-3.5 text-right font-mono font-bold text-[#006c49]">
                        {formatTaka(pay.amount)}
                      </td>
                      <td className="p-3.5 text-center">
                        <span className="inline-block px-2.5 py-0.5 bg-[#6cf8bb]/30 text-[#00714d] rounded-full text-xs font-bold">
                          {pay.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

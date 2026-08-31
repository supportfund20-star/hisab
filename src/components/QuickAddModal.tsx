import React, { useState } from 'react';
import { Member, ExpenseItem, PaymentRecord } from '../types';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: Member[];
  onAddExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  onAddPayment: (item: Omit<PaymentRecord, 'id'>) => void;
  onSaveDailyMeal: (record: { memberId: string; date: string; morning: number; lunch: number; dinner: number }) => void;
  onAddMember?: (data: { name: string; room?: string; phone?: string }) => void;
  initialTab?: 'expense' | 'payment' | 'meal' | 'member';
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  onClose,
  members,
  onAddExpense,
  onAddPayment,
  onSaveDailyMeal,
  onAddMember,
  initialTab = 'expense',
}) => {
  const [tab, setTab] = useState<'expense' | 'payment' | 'meal' | 'member'>(initialTab);

  // Form states
  const [date, setDate] = useState('2023-10-15');
  const [memberId, setMemberId] = useState(members[0]?.id || 'm1');

  // Expense fields
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expTags, setExpTags] = useState<('সকাল' | 'দুপুর' | 'রাত')[]>(['দুপুর']);

  // Payment fields
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState<'ক্যাশ' | 'বিকাশ' | 'নগদ' | 'ব্যাংক'>('ক্যাশ');

  // Meal fields
  const [morning, setMorning] = useState(0.5);
  const [lunch, setLunch] = useState(0.5);
  const [dinner, setDinner] = useState(0);

  // Member fields
  const [memberName, setMemberName] = useState('');
  const [memberRoom, setMemberRoom] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberPassword, setMemberPassword] = useState('123456');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (tab === 'expense') {
      if (!expDesc.trim() || !expAmount) return;
      onAddExpense({
        date,
        description: expDesc.trim(),
        amount: parseFloat(expAmount),
        mealTags: expTags,
        category: 'দৈনিক বাজার',
      });
    } else if (tab === 'payment') {
      if (!payAmount) return;
      onAddPayment({
        date,
        memberId,
        amount: parseFloat(payAmount),
        method: payMethod,
        note: 'হিসাব যোগ করুন হতে এন্ট্রি',
        status: 'অনুমোদিত',
      });
    } else if (tab === 'meal') {
      onSaveDailyMeal({
        memberId,
        date,
        morning,
        lunch,
        dinner: 0,
      });
    } else if (tab === 'member') {
      if (!memberName.trim()) return;
      if (onAddMember) {
        onAddMember({
          name: memberName,
          room: memberRoom,
          phone: memberPhone,
          password: memberPassword,
        });
      }
      setMemberName('');
      setMemberRoom('');
      setMemberPhone('');
      setMemberPassword('123456');
    }

    onClose();
  };

  return (
    <div 
      id="quick-add-modal-overlay"
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
    >
      <div 
        id="quick-add-modal"
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#c5c6cd] relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading font-bold text-lg text-[#191c1e] flex items-center gap-2 m-0">
            <span className="material-symbols-outlined text-[#091426]">
              {tab === 'member' ? 'person_add' : 'add_circle'}
            </span>
            {tab === 'member' ? 'নতুন সদস্য যোগ করুন' : 'হিসাব যোগ করুন'}
          </h3>
          <button
            onClick={onClose}
            className="text-[#75777d] hover:text-[#191c1e] p-1.5 rounded-full hover:bg-[#f2f4f6] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-[#f2f4f6] p-1 rounded-xl mb-4 border border-[#c5c6cd] gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab('expense')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              tab === 'expense' ? 'bg-[#091426] text-white shadow-xs' : 'text-[#45474c]'
            }`}
          >
            বাজার খরচ
          </button>
          <button
            type="button"
            onClick={() => setTab('payment')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              tab === 'payment' ? 'bg-[#006c49] text-white shadow-xs' : 'text-[#45474c]'
            }`}
          >
            টাকা জমা
          </button>
          <button
            type="button"
            onClick={() => setTab('meal')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              tab === 'meal' ? 'bg-[#091426] text-white shadow-xs' : 'text-[#45474c]'
            }`}
          >
            মিল এন্ট্রি
          </button>
          <button
            type="button"
            onClick={() => setTab('member')}
            className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              tab === 'member' ? 'bg-[#1e293b] text-[#6cf8bb] shadow-xs' : 'text-[#45474c]'
            }`}
          >
            + সদস্য যোগ
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {tab !== 'member' && (
            <div>
              <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">তারিখ</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                required
              />
            </div>
          )}

          {(tab === 'payment' || tab === 'meal') && (
            <div>
              <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">সদস্য</label>
              <select
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.room})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Member Creation Fields */}
          {tab === 'member' && (
            <>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                  সদস্যের নাম <span className="text-[#ba1a1a]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="যেমন: তানভীর আহমেদ"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                  required
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                  বিপি নম্বর (BP Number)
                </label>
                <input
                  type="text"
                  placeholder="যেমন: BP-204"
                  value={memberRoom}
                  onChange={(e) => setMemberRoom(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                  মোবাইল নম্বর
                </label>
                <input
                  type="text"
                  placeholder="যেমন: 01712-345678"
                  value={memberPhone}
                  onChange={(e) => setMemberPhone(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                  লগইন পাসওয়ার্ড <span className="text-[#ba1a1a]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="যেমন: 123456"
                  value={memberPassword}
                  onChange={(e) => setMemberPassword(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] font-mono outline-none"
                  required
                />
                <p className="text-[10px] text-[#75777d] mt-0.5">
                  সদস্য এই পাসওয়ার্ড এবং বিপি নম্বর দিয়ে সিস্টেমে লগইন করতে পারবেন
                </p>
              </div>
            </>
          )}

          {/* Expense Fields */}
          {tab === 'expense' && (
            <>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">আইটেম বিবরণ</label>
                <input
                  type="text"
                  placeholder="যেমন: মাছ, আলু, তেল"
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">খরচের পরিমাণ (৳)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] font-mono font-bold outline-none"
                  required
                />
              </div>
            </>
          )}

          {/* Payment Fields */}
          {tab === 'payment' && (
            <>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">জমার পরিমাণ (৳)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg px-3 py-2 text-xs text-[#191c1e] font-mono font-bold outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">পেমেন্ট মেথড</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['ক্যাশ', 'বিকাশ', 'নগদ', 'ব্যাংক'] as const).map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setPayMethod(m)}
                      className={`py-1.5 text-xs font-bold rounded-lg border transition-all ${
                        payMethod === m
                          ? 'bg-[#6cf8bb] text-[#00714d] border-[#006c49]'
                          : 'border-[#c5c6cd] text-[#45474c]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Meal Fields */}
          {tab === 'meal' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">সকাল</label>
                <select
                  value={morning}
                  onChange={(e) => setMorning(parseFloat(e.target.value))}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-xs text-[#191c1e] outline-none font-medium"
                >
                  <option value="0.5">০.৫ মিল</option>
                  <option value="0">মিল বন্ধ (০ মিল)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">দুপুর</label>
                <select
                  value={lunch}
                  onChange={(e) => setLunch(parseFloat(e.target.value))}
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-xs text-[#191c1e] outline-none font-medium"
                >
                  <option value="0.5">০.৫ মিল</option>
                  <option value="0">মিল বন্ধ (০ মিল)</option>
                </select>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#091426] text-white py-2.5 rounded-xl font-bold text-xs hover:bg-[#1e293b] active:scale-[0.98] transition-all cursor-pointer shadow-xs"
            >
              সংরক্ষণ করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

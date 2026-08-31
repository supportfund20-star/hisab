import React, { useState } from 'react';
import { Member, DailyMealRecord, ViewRole } from '../types';
import { toBengaliNumber, formatDateBengali } from '../utils/bengaliUtils';

interface MealManagementProps {
  members: Member[];
  dailyMeals: DailyMealRecord[];
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  onSaveDailyMeal: (record: { memberId: string; date: string; morning: number; lunch: number; dinner?: number }) => void;
  onToggleStatus: (memberId: string) => void;
  onOpenFilter: () => void;
  viewRole?: ViewRole;
}

export const MealManagement: React.FC<MealManagementProps> = ({
  members,
  dailyMeals,
  selectedDate,
  setSelectedDate,
  onSaveDailyMeal,
  onToggleStatus,
  onOpenFilter,
  viewRole = 'admin',
}) => {
  // Active member selected for single entry
  const [selectedMemberId, setSelectedMemberId] = useState(members[0]?.id || 'm1');
  const [morningMeal, setMorningMeal] = useState<number>(0.5);
  const [lunchMeal, setLunchMeal] = useState<number>(0.5);

  // Month navigation in calendar
  const [calendarMonth] = useState('অক্টোবর ২০২৩');

  // Find meal record for selected member & date to pre-populate
  React.useEffect(() => {
    const existing = dailyMeals.find(
      (m) => m.memberId === selectedMemberId && m.date === selectedDate
    );
    if (existing) {
      setMorningMeal(existing.morning);
      setLunchMeal(existing.lunch);
    } else {
      setMorningMeal(0.5);
      setLunchMeal(0.5);
    }
  }, [selectedMemberId, selectedDate, dailyMeals]);

  const handleSaveMeal = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveDailyMeal({
      memberId: selectedMemberId,
      date: selectedDate,
      morning: morningMeal,
      lunch: lunchMeal,
      dinner: 0,
    });
  };

  // Quick inline update for member table
  const handleQuickInlineUpdate = (memberId: string, time: 'morning' | 'lunch', currentVal: number) => {
    const existing = dailyMeals.find((m) => m.memberId === memberId && m.date === selectedDate) || {
      morning: 0.5,
      lunch: 0.5,
      dinner: 0,
    };

    // Cycle through: 0.5 -> 0 (মিল বন্ধ) -> 0.5
    const nextVal = currentVal > 0 ? 0 : 0.5;

    onSaveDailyMeal({
      memberId,
      date: selectedDate,
      morning: time === 'morning' ? nextVal : existing.morning,
      lunch: time === 'lunch' ? nextVal : existing.lunch,
      dinner: 0,
    });
  };

  // Calculate table rows for today
  const memberMealRows = members.map((m) => {
    const record = dailyMeals.find((r) => r.memberId === m.id && r.date === selectedDate);
    const morning = record !== undefined ? record.morning : m.status === 'active' ? 0.5 : 0;
    const lunch = record !== undefined ? record.lunch : m.status === 'active' ? 0.5 : 0;
    const totalToday = morning + lunch;

    return {
      member: m,
      morning,
      lunch,
      totalToday,
    };
  });

  const totalDayMeals = memberMealRows.reduce((acc, row) => acc + row.totalToday, 0);
  const activeMembersCount = members.filter((m) => m.status === 'active').length;

  // Calendar dates mock generator for the grid
  const daysInMonth = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div id="meal-management-view" className="space-y-6">
      {/* View Role Notice Banner if Member */}
      {viewRole === 'member' && (
        <div className="bg-[#d8e3fb]/60 border border-[#b6c7ea] rounded-xl p-3.5 flex items-center gap-3 text-xs md:text-sm text-[#111c2d]">
          <span className="material-symbols-outlined text-[#091426] text-[22px]">visibility</span>
          <div>
            <p className="font-bold m-0 text-[#091426]">সদস্য রিড-অনলি মোড</p>
            <p className="text-[#45474c] m-0 text-xs mt-0.5">
              আপনি মেসের মিল তালিকা ও দৈনিক রেকর্ড দেখতে পাচ্ছেন। মিল যোগ বা সংশোধন কেবল মেস ম্যানেজার করতে পারেন।
            </p>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="flex justify-between items-end border-b border-[#c5c6cd] pb-4">
        <div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#191c1e] m-0">
            মিল ম্যানেজমেন্ট
          </h2>
          <p className="text-[#45474c] text-sm md:text-base mt-1">
            {viewRole === 'admin' ? 'ডেইলি মিল এন্ট্রি এবং ট্র্যাকিং' : 'দৈনিক মিল ও উপস্থিতির তালিকা'}
          </p>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Daily Entry & Calendar (1 col) */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Daily Meal Entry Card (Admin only) */}
          {viewRole === 'admin' ? (
            <section 
              id="card-daily-meal-entry"
              className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs"
            >
              <h3 className="font-heading text-lg font-bold text-[#191c1e] mb-1">
                ডেইলি মিল এন্ট্রি
              </h3>
              <p className="text-[#45474c] text-xs font-medium mb-4">
                তারিখ: {formatDateBengali(selectedDate)}
              </p>

              <form onSubmit={handleSaveMeal} className="flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    সদস্য নির্বাচন <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <select
                    id="select-meal-entry-member"
                    value={selectedMemberId}
                    onChange={(e) => setSelectedMemberId(e.target.value)}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-sm text-[#191c1e] focus:ring-1 focus:ring-[#091426] focus:border-[#091426] outline-none font-medium"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.room})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    সকাল <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <select
                    id="select-meal-morning"
                    value={morningMeal}
                    onChange={(e) => setMorningMeal(parseFloat(e.target.value))}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-sm text-[#191c1e] focus:ring-1 focus:ring-[#091426] focus:border-[#091426] outline-none font-medium"
                  >
                    <option value="0.5">০.৫ মিল</option>
                    <option value="0">মিল বন্ধ (০ মিল)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-label text-[#45474c] mb-1 font-semibold">
                    দুপুর <span className="text-[#ba1a1a]">*</span>
                  </label>
                  <select
                    id="select-meal-lunch"
                    value={lunchMeal}
                    onChange={(e) => setLunchMeal(parseFloat(e.target.value))}
                    className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-sm text-[#191c1e] focus:ring-1 focus:ring-[#091426] focus:border-[#091426] outline-none font-medium"
                  >
                    <option value="0.5">০.৫ মিল</option>
                    <option value="0">মিল বন্ধ (০ মিল)</option>
                  </select>
                </div>

                <button
                  id="btn-save-daily-meal"
                  type="submit"
                  className="w-full bg-[#091426] text-white font-bold py-2.5 rounded-lg mt-2 hover:bg-[#1e293b] active:scale-[0.98] transition-all shadow-xs cursor-pointer text-sm"
                >
                  মিল সেভ করুন
                </button>
              </form>
            </section>
          ) : (
            <section 
              id="card-member-meal-info"
              className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs"
            >
              <h3 className="font-heading text-lg font-bold text-[#191c1e] mb-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006c49]">calendar_today</span>
                নির্বাচিত তারিখ
              </h3>
              <p className="text-sm font-bold text-[#091426] mt-2 mb-1">
                {formatDateBengali(selectedDate)}
              </p>
              <p className="text-xs text-[#45474c]">
                নিচের ক্যালেন্ডার থেকে যেকোনো তারিখ সিলেক্ট করে ওই দিনের মিলের হিসাব দেখতে পারেন।
              </p>
            </section>
          )}

          {/* Meal Schedule Calendar Overview Card */}
          <section 
            id="card-meal-calendar"
            className="bg-white border border-[#c5c6cd] rounded-xl p-5 md:p-6 shadow-xs"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-heading font-bold text-[#191c1e] text-base m-0">
                {calendarMonth}
              </h3>
              <div className="flex gap-1.5">
                <button 
                  onClick={() => alert('পূর্ববর্তী মাস লোড করা হচ্ছে')}
                  className="p-1 rounded-md hover:bg-[#eceef0] text-[#45474c] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <button 
                  onClick={() => alert('পরবর্তী মাস লোড করা হচ্ছে')}
                  className="p-1 rounded-md hover:bg-[#eceef0] text-[#45474c] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Calendar Days Header */}
            <div className="grid grid-cols-7 gap-1 text-center font-label text-xs font-semibold mb-2 text-[#75777d]">
              <div>রবি</div>
              <div>সোম</div>
              <div>মঙ্গল</div>
              <div>বুধ</div>
              <div>বৃহঃ</div>
              <div>শুক্র</div>
              <div>শনি</div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
              {daysInMonth.map((day) => {
                const dayStr = day < 10 ? `0${day}` : `${day}`;
                const dateKey = `2023-10-${dayStr}`;
                const isSelected = selectedDate === dateKey || day === 15;
                const isPast = day < 15;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(`2023-10-${dayStr}`)}
                    className={`py-2 rounded-lg transition-all flex flex-col items-center justify-center cursor-pointer ${
                      isSelected
                        ? 'bg-[#091426] text-white font-bold shadow-xs'
                        : isPast
                        ? 'bg-[#f2f4f6] text-[#191c1e] hover:bg-[#e0e3e5]'
                        : 'text-[#45474c] hover:bg-[#f2f4f6]'
                    }`}
                  >
                    <span>{toBengaliNumber(day)}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Member Wise Count Table (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <section 
            id="card-member-wise-meal-count"
            className="bg-white border border-[#c5c6cd] rounded-xl shadow-xs overflow-hidden flex flex-col min-h-[560px]"
          >
            <div className="p-4 md:p-5 border-b border-[#c5c6cd] flex justify-between items-center bg-[#f7f9fb]">
              <h3 className="font-heading text-base md:text-lg font-bold text-[#191c1e] m-0 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#091426] text-[20px]">people_alt</span>
                মেম্বার ওয়াইজ মিল কাউন্ট
              </h3>
              <button
                id="btn-filter-meal-table"
                onClick={onOpenFilter}
                className="flex items-center gap-1 text-[#091426] font-label text-xs font-bold hover:underline cursor-pointer bg-[#d8e3fb] px-3 py-1.5 rounded-full"
              >
                <span className="material-symbols-outlined text-[16px]">filter_list</span>
                ফিল্টার
              </button>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead className="bg-[#f2f4f6] font-label text-xs font-semibold text-[#45474c]">
                  <tr>
                    <th className="p-3.5 border-b border-[#c5c6cd]">নাম</th>
                    <th className="p-3.5 border-b border-[#c5c6cd] text-center">সকাল</th>
                    <th className="p-3.5 border-b border-[#c5c6cd] text-center">দুপুর</th>
                    <th className="p-3.5 border-b border-[#c5c6cd] text-center">মোট (আজ)</th>
                    <th className="p-3.5 border-b border-[#c5c6cd] text-right">স্ট্যাটাস</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-[#191c1e] divide-y divide-[#c5c6cd]/50">
                  {memberMealRows.map((row) => {
                    const isClosed = row.member.status === 'inactive' || row.totalToday === 0;

                    return (
                      <tr
                        key={row.member.id}
                        className={`hover:bg-[#f7f9fb] transition-colors ${
                          isClosed ? 'bg-[#ffdad6]/20' : ''
                        }`}
                      >
                        <td className="p-3.5 flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${row.member.avatarColor} flex items-center justify-center font-bold text-xs shadow-xs`}>
                            {row.member.initial}
                          </div>
                          <div>
                            <p className="font-semibold text-[#191c1e] m-0">{row.member.name}</p>
                            <p className="text-[11px] text-[#75777d] m-0 font-label">{row.member.room}</p>
                          </div>
                        </td>

                        {/* Breakfast */}
                        <td className="p-3.5 text-center">
                          {viewRole === 'admin' ? (
                            <button
                              onClick={() => handleQuickInlineUpdate(row.member.id, 'morning', row.morning)}
                              className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-transform active:scale-90 ${
                                row.morning > 0
                                  ? 'bg-[#eceef0] text-[#191c1e] hover:bg-[#d8e3fb]'
                                  : 'bg-[#ffdad6] text-[#93000a]'
                              }`}
                              title="ক্লিক করে পরিবর্তন করুন (০.৫ ➔ বন্ধ)"
                            >
                              {row.morning === 0 ? 'বন্ধ' : toBengaliNumber(row.morning)}
                            </button>
                          ) : (
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                                row.morning > 0
                                  ? 'bg-[#eceef0] text-[#191c1e]'
                                  : 'bg-[#ffdad6] text-[#93000a]'
                              }`}
                            >
                              {row.morning === 0 ? 'বন্ধ' : toBengaliNumber(row.morning)}
                            </span>
                          )}
                        </td>

                        {/* Lunch */}
                        <td className="p-3.5 text-center">
                          {viewRole === 'admin' ? (
                            <button
                              onClick={() => handleQuickInlineUpdate(row.member.id, 'lunch', row.lunch)}
                              className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-transform active:scale-90 ${
                                row.lunch > 0
                                  ? 'bg-[#eceef0] text-[#191c1e] hover:bg-[#d8e3fb]'
                                  : 'bg-[#ffdad6] text-[#93000a]'
                              }`}
                              title="ক্লিক করে পরিবর্তন করুন (০.৫ ➔ বন্ধ)"
                            >
                              {row.lunch === 0 ? 'বন্ধ' : toBengaliNumber(row.lunch)}
                            </button>
                          ) : (
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                                row.lunch > 0
                                  ? 'bg-[#eceef0] text-[#191c1e]'
                                  : 'bg-[#ffdad6] text-[#93000a]'
                              }`}
                            >
                              {row.lunch === 0 ? 'বন্ধ' : toBengaliNumber(row.lunch)}
                            </span>
                          )}
                        </td>

                        <td className="p-3.5 text-center font-bold text-base">
                          {toBengaliNumber(row.totalToday)}
                        </td>

                        <td className="p-3.5 text-right">
                          {viewRole === 'admin' ? (
                            <button
                              onClick={() => onToggleStatus(row.member.id)}
                              className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                                row.member.status === 'active'
                                  ? 'text-[#006c49] bg-[#6cf8bb]/30 hover:bg-[#6cf8bb]/50'
                                  : 'text-[#ba1a1a] bg-[#ffdad6]/60 hover:bg-[#ffdad6]'
                              }`}
                              title="স্ট্যাটাস টগল করুন"
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  row.member.status === 'active' ? 'bg-[#006c49]' : 'bg-[#ba1a1a]'
                                }`}
                              ></span>
                              {row.member.status === 'active' ? 'একটিভ' : 'বন্ধ'}
                            </button>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-bold ${
                                row.member.status === 'active'
                                  ? 'text-[#006c49] bg-[#6cf8bb]/30'
                                  : 'text-[#ba1a1a] bg-[#ffdad6]/60'
                              }`}
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  row.member.status === 'active' ? 'bg-[#006c49]' : 'bg-[#ba1a1a]'
                                }`}
                              ></span>
                              {row.member.status === 'active' ? 'একটিভ' : 'বন্ধ'}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="p-4 border-t border-[#c5c6cd] bg-[#f7f9fb] flex justify-between items-center text-sm font-semibold text-[#45474c]">
              <span className="font-label">মোট মিল: {toBengaliNumber(totalDayMeals)}</span>
              <span className="font-label">একটিভ মেম্বার: {toBengaliNumber(activeMembersCount)} / {toBengaliNumber(members.length)}</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

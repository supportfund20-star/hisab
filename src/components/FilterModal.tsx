import React from 'react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      id="filter-modal-overlay"
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in"
    >
      <div 
        id="filter-modal"
        className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-[#c5c6cd]"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading font-bold text-lg text-[#191c1e] flex items-center gap-2 m-0">
            <span className="material-symbols-outlined text-[#091426]">tune</span>
            ফিল্টার অপশন
          </h3>
          <button
            onClick={onClose}
            className="text-[#75777d] hover:text-[#191c1e] p-1 rounded-full"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-4 text-xs font-semibold text-[#45474c]">
          <div>
            <label className="block mb-1">তারিখের ব্যাপ্তি</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                defaultValue="2023-10-01"
                className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-[#191c1e] outline-none"
              />
              <input
                type="date"
                defaultValue="2023-10-31"
                className="bg-[#f2f4f6] border border-[#c5c6cd] rounded-lg p-2 text-[#191c1e] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">মিলের সময়</label>
            <div className="flex gap-2">
              {['সকল', 'সকাল', 'দুপুর', 'রাত'].map((t, idx) => (
                <button
                  key={t}
                  type="button"
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    idx === 0
                      ? 'bg-[#d8e3fb] text-[#111c2d] border-[#091426]'
                      : 'border-[#c5c6cd] hover:bg-[#f2f4f6]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-1">স্ট্যাটাস</label>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 py-1.5 bg-[#6cf8bb]/30 text-[#00714d] border border-[#006c49] rounded-lg font-bold"
              >
                একটিভ
              </button>
              <button
                type="button"
                className="flex-1 py-1.5 border border-[#c5c6cd] rounded-lg"
              >
                বন্ধ
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 bg-[#f2f4f6] text-[#191c1e] py-2 rounded-xl text-xs font-bold hover:bg-[#e0e3e5]"
          >
            রিসেট
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-[#091426] text-white py-2 rounded-xl text-xs font-bold hover:bg-[#1e293b]"
          >
            প্রয়োগ করুন
          </button>
        </div>
      </div>
    </div>
  );
};

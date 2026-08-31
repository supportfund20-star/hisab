import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div 
      id="app-toast-notification"
      className="fixed bottom-20 md:bottom-6 right-6 z-50 bg-[#091426] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-[#6cf8bb]/30 animate-in slide-in-from-bottom-5"
    >
      <span className="material-symbols-outlined text-[#6cf8bb] text-[20px]">check_circle</span>
      <span className="text-xs md:text-sm font-semibold">{message}</span>
    </div>
  );
};

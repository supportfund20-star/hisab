import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, AuthUser, Member } from '../types';
import { toBengaliNumber } from '../utils/bengaliUtils';

interface ChatViewProps {
  currentUser: AuthUser | null;
  members: Member[];
  chatMessages: ChatMessage[];
  onSendMessage: (text: string, type?: 'text' | 'announcement' | 'meal_request') => void;
  onDeleteMessage?: (id: string) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  currentUser,
  members,
  chatMessages,
  onSendMessage,
  onDeleteMessage,
}) => {
  const [inputText, setInputText] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'announcement' | 'meal_request'>('all');
  const [msgType, setMsgType] = useState<'text' | 'announcement' | 'meal_request'>('text');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, activeFilter]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim(), msgType);
    setInputText('');
    setMsgType('text');
  };

  const handleQuickSend = (text: string, type: 'text' | 'announcement' | 'meal_request') => {
    onSendMessage(text, type);
  };

  const filteredMessages = chatMessages.filter((msg) => {
    if (activeFilter === 'all') return true;
    return msg.type === activeFilter;
  });

  const formatMessageTime = (timestamp: number) => {
    const d = new Date(timestamp);
    const hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'দুপুর/রাত' : 'সকাল';
    const hour12 = hours % 12 || 12;
    return `${ampm} ${toBengaliNumber(hour12)}:${toBengaliNumber(minutes)}`;
  };

  return (
    <div id="chat-management-view" className="space-y-4 font-bengali">
      {/* Header & Status Bar */}
      <div className="bg-white rounded-2xl border border-[#c5c6cd] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#091426] text-[#6cf8bb] flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[22px]">forum</span>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-heading font-extrabold text-[#091426]">
                মেস লাইভ চ্যাট ও আলোচনা
              </h2>
              <p className="text-xs text-[#5a5d62]">
                সদস্য ও ম্যানেজারের রিয়েল-টাইম বার্তা আদান-প্রদান (ফায়ারবেস ক্লাউড সিঙ্ক)
              </p>
            </div>
          </div>
        </div>

        {/* Live Status Badge */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#d8f8e8] text-[#006c49] border border-[#006c49]/20 px-3 py-1.5 rounded-full text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#00714d] animate-pulse" />
            ফায়ারবেস লাইভ কানেক্টেড
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeFilter === 'all'
              ? 'bg-[#091426] text-white shadow-xs'
              : 'bg-white text-[#45474c] hover:bg-[#eaf0f8] border border-[#c5c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">chat</span>
          <span>সকল বার্তা ({toBengaliNumber(chatMessages.length)})</span>
        </button>

        <button
          onClick={() => setActiveFilter('announcement')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeFilter === 'announcement'
              ? 'bg-[#006c49] text-white shadow-xs'
              : 'bg-white text-[#45474c] hover:bg-[#eaf0f8] border border-[#c5c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">campaign</span>
          <span>নোটিশ ও ঘোষণা ({toBengaliNumber(chatMessages.filter((m) => m.type === 'announcement').length)})</span>
        </button>

        <button
          onClick={() => setActiveFilter('meal_request')}
          className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
            activeFilter === 'meal_request'
              ? 'bg-[#8c5000] text-white shadow-xs'
              : 'bg-white text-[#45474c] hover:bg-[#eaf0f8] border border-[#c5c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">restaurant</span>
          <span>মিল আপডেট ও অনুরোধ ({toBengaliNumber(chatMessages.filter((m) => m.type === 'meal_request').length)})</span>
        </button>
      </div>

      {/* Quick Action Chips */}
      <div className="bg-[#f0f4f8] p-3 rounded-xl border border-[#d8e0e8] flex items-center gap-2 overflow-x-auto text-xs font-semibold">
        <span className="text-[#5a5d62] text-[11px] font-bold whitespace-nowrap">দ্রুত বার্তা:</span>
        <button
          onClick={() => handleQuickSend('আজ সকালের মিল বন্ধ থাকবে।', 'meal_request')}
          className="bg-white hover:bg-[#e0e8f4] text-[#191c1e] px-2.5 py-1 rounded-lg border border-[#c5c6cd] transition-all whitespace-nowrap cursor-pointer shadow-2xs"
        >
          🚫 আজ সকালের মিল বন্ধ
        </button>
        <button
          onClick={() => handleQuickSend('আজ দুপুরের মিল চালু রাখব।', 'meal_request')}
          className="bg-white hover:bg-[#e0e8f4] text-[#191c1e] px-2.5 py-1 rounded-lg border border-[#c5c6cd] transition-all whitespace-nowrap cursor-pointer shadow-2xs"
        >
          🍛 আজ দুপুরের মিল চালু
        </button>
        <button
          onClick={() => handleQuickSend('বাজারের টাকা পরিশোধ করেছি, চেক করবেন।', 'text')}
          className="bg-white hover:bg-[#e0e8f4] text-[#191c1e] px-2.5 py-1 rounded-lg border border-[#c5c6cd] transition-all whitespace-nowrap cursor-pointer shadow-2xs"
        >
          💳 টাকা পরিশোধ করেছি
        </button>
        {currentUser?.role === 'admin' && (
          <button
            onClick={() => handleQuickSend('সবাই রাত ১০টার মধ্যে সকালের মিল কনফার্ম করুন।', 'announcement')}
            className="bg-[#091426] hover:bg-[#1a2842] text-white px-2.5 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer shadow-2xs"
          >
            📢 মিল কনফার্মেশনের নোটিশ
          </button>
        )}
      </div>

      {/* Main Chat Box Container */}
      <div className="bg-white rounded-2xl border border-[#c5c6cd] shadow-sm flex flex-col h-[520px]">
        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-[#f8fafc]">
          {filteredMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#75777d]">
              <span className="material-symbols-outlined text-[48px] text-[#c5c6cd] mb-2">chat_bubble_outline</span>
              <p className="text-sm font-bold text-[#191c1e]">এখনো কোনো মেসেজ নেই</p>
              <p className="text-xs text-[#5a5d62] max-w-xs mt-1">
                নিচের ইনপুট বক্সে আপনার বার্তা লিখুন অথবা দ্রুত বাটন থেকে পাঠাতে পারেন।
              </p>
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isMe = currentUser && (
                currentUser.role === 'admin' 
                  ? msg.senderRole === 'admin'
                  : msg.senderId === (currentUser.memberId || currentUser.bpNumber)
              );

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-full`}
                >
                  {/* Sender Name & Role info */}
                  <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px] text-[#5a5d62]">
                    <span className="font-bold text-[#191c1e]">{msg.senderName}</span>
                    {msg.senderRole === 'admin' ? (
                      <span className="bg-[#091426] text-[#6cf8bb] text-[10px] font-bold px-1.5 py-0.2 rounded">
                        অ্যাডমিন
                      </span>
                    ) : (
                      <span className="bg-[#e0e8f4] text-[#004ba0] text-[10px] font-bold px-1.5 py-0.2 rounded">
                        {msg.senderBp || 'সদস্য'}
                      </span>
                    )}
                    <span>• {formatMessageTime(msg.createdAt)}</span>
                  </div>

                  {/* Bubble */}
                  <div
                    className={`relative group rounded-2xl px-4 py-2.5 max-w-[85%] sm:max-w-[70%] text-sm shadow-xs ${
                      isMe
                        ? 'bg-[#091426] text-white rounded-br-none'
                        : msg.type === 'announcement'
                        ? 'bg-[#d8f8e8] text-[#004d34] border border-[#006c49]/30 rounded-bl-none'
                        : msg.type === 'meal_request'
                        ? 'bg-[#ffeed2] text-[#653e00] border border-[#8c5000]/20 rounded-bl-none'
                        : 'bg-white text-[#191c1e] border border-[#c5c6cd] rounded-bl-none'
                    }`}
                  >
                    {/* Badge for announcement / meal request */}
                    {msg.type === 'announcement' && (
                      <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider mb-1 bg-white/80 px-2 py-0.5 rounded text-[#006c49]">
                        <span className="material-symbols-outlined text-[14px]">campaign</span>
                        জরুরি ঘোষণা
                      </div>
                    )}
                    {msg.type === 'meal_request' && (
                      <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider mb-1 bg-white/80 px-2 py-0.5 rounded text-[#8c5000]">
                        <span className="material-symbols-outlined text-[14px]">restaurant_menu</span>
                        মিল সংক্রান্ত আপডেট
                      </div>
                    )}

                    <p className="leading-relaxed whitespace-pre-wrap break-words">{msg.text}</p>

                    {/* Delete button (Admin or Sender) */}
                    {(currentUser?.role === 'admin' || isMe) && onDeleteMessage && (
                      <button
                        onClick={() => onDeleteMessage(msg.id)}
                        className="absolute -top-2 -right-2 bg-white text-[#ba1a1a] hover:bg-[#ffdad6] border border-[#c5c6cd] w-5 h-5 rounded-full items-center justify-center shadow-xs hidden group-hover:flex transition-all cursor-pointer"
                        title="মেসেজ মুছুন"
                      >
                        <span className="material-symbols-outlined text-[12px]">close</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input & Form Area */}
        <form onSubmit={handleSend} className="p-3 sm:p-4 bg-white border-t border-[#e0e3e5] rounded-b-2xl">
          {currentUser?.role === 'admin' && (
            <div className="flex items-center gap-3 mb-2 px-1 text-xs">
              <span className="font-bold text-[#5a5d62]">বার্তার ধরন:</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="msgType"
                  checked={msgType === 'text'}
                  onChange={() => setMsgType('text')}
                  className="accent-[#091426]"
                />
                <span>সাধারণ</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="msgType"
                  checked={msgType === 'announcement'}
                  onChange={() => setMsgType('announcement')}
                  className="accent-[#006c49]"
                />
                <span className="text-[#006c49] font-bold">জরুরি নোটিশ</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="msgType"
                  checked={msgType === 'meal_request'}
                  onChange={() => setMsgType('meal_request')}
                  className="accent-[#8c5000]"
                />
                <span className="text-[#8c5000] font-bold">মিল সংক্রান্ত</span>
              </label>
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                currentUser?.role === 'admin'
                  ? 'অ্যাডমিন হিসেবে বার্তা বা নোটিশ লিখুন...'
                  : 'মেসেজ বা মিল সংক্রান্ত তথ্য লিখুন...'
              }
              className="flex-1 bg-[#f7f9fb] border border-[#c5c6cd] rounded-xl px-4 py-2.5 text-sm text-[#191c1e] outline-none focus:border-[#091426] transition-colors"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-[#091426] text-white hover:bg-[#1a2842] disabled:opacity-50 disabled:cursor-not-allowed px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-all active:scale-95"
            >
              <span>পাঠান</span>
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

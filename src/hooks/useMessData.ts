import { useState, useEffect } from 'react';
import { 
  Member, 
  ExpenseItem, 
  PaymentRecord, 
  DailyMealRecord, 
  MessSettings, 
  ViewRole, 
  NavigationTab,
  AuthUser,
  ChatMessage
} from '../types';
import { 
  initialMembers, 
  initialExpenses, 
  initialPayments, 
  initialDailyMeals, 
  initialSettings 
} from '../data/initialData';
import {
  subscribeToMembers,
  saveMemberToFirestore,
  deleteMemberFromFirestore,
  subscribeToExpenses,
  saveExpenseToFirestore,
  deleteExpenseFromFirestore,
  subscribeToPayments,
  savePaymentToFirestore,
  subscribeToDailyMeals,
  saveDailyMealToFirestore,
  subscribeToSettings,
  saveSettingsToFirestore,
  subscribeToChatMessages,
  sendChatMessageToFirestore,
  deleteChatMessageFromFirestore,
  seedInitialDataIfEmpty,
} from '../services/firestoreService';
import { checkFirestoreConnection } from '../firebase';

const STORAGE_PREFIX = 'amader_mess_';

export function useMessData() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}auth_user`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Navigation & Role State
  const [viewRole, setViewRole] = useState<ViewRole>(() => {
    return (localStorage.getItem(`${STORAGE_PREFIX}role`) as ViewRole) || 'admin';
  });
  
  const [activeTab, setActiveTab] = useState<NavigationTab>(() => {
    return (localStorage.getItem(`${STORAGE_PREFIX}tab`) as NavigationTab) || 'dashboard';
  });

  const [selectedMemberId, setSelectedMemberId] = useState<string>(() => {
    return localStorage.getItem(`${STORAGE_PREFIX}selected_member`) || 'm1';
  });

  const [selectedDate, setSelectedDate] = useState<string>('2023-10-15');

  // Core Data State
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}members`);
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}expenses`);
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}payments`);
    return saved ? JSON.parse(saved) : initialPayments;
  });

  const [dailyMeals, setDailyMeals] = useState<DailyMealRecord[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}daily_meals`);
    return saved ? JSON.parse(saved) : initialDailyMeals;
  });

  const [settings, setSettings] = useState<MessSettings>(() => {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}settings`);
    return saved ? JSON.parse(saved) : initialSettings;
  });

  // Chat Messages State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      senderId: 'admin',
      senderName: 'মেস ম্যানেজার',
      senderRole: 'admin',
      text: 'স্বাগতম আমাদের মেস গ্রুপ চ্যাটে! জরুরি নোটিশ ও মিল সংক্রান্ত তথ্য এখানে শেয়ার করা হবে।',
      createdAt: Date.now() - 3600000 * 5,
      type: 'announcement',
    }
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState<{ id: string; text: string; time: string; read: boolean }[]>([
    { id: 'n1', text: 'রহিম উদ্দিন নতুন বাজার খরচ যোগ করেছেন (৳ ১,২০০)', time: '১০ মিনিট আগে', read: false },
    { id: 'n2', text: 'করিম সাহেব ৳ ৩,৫০০ জমা দিয়েছেন', time: '১ ঘণ্টা আগে', read: false },
    { id: 'n3', text: 'আজকের রাতের মিলের সময়সূচি আপডেট করা হয়েছে', time: '৩ ঘণ্টা আগে', read: true },
  ]);

  // Modals state
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddType, setQuickAddType] = useState<'expense' | 'payment' | 'meal' | 'member'>('expense');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize Firestore listeners & sync
  useEffect(() => {
    // 1. Connection check and seed
    checkFirestoreConnection();
    seedInitialDataIfEmpty(
      initialMembers,
      initialExpenses,
      initialPayments,
      initialDailyMeals,
      initialSettings
    );

    // 2. Real-time subscriptions
    const unsubMembers = subscribeToMembers((firestoreMembers) => {
      if (firestoreMembers && firestoreMembers.length > 0) {
        setMembers(firestoreMembers);
      }
    });

    const unsubExpenses = subscribeToExpenses((firestoreExpenses) => {
      if (firestoreExpenses) {
        setExpenses(firestoreExpenses);
      }
    });

    const unsubPayments = subscribeToPayments((firestorePayments) => {
      if (firestorePayments) {
        setPayments(firestorePayments);
      }
    });

    const unsubDailyMeals = subscribeToDailyMeals((firestoreMeals) => {
      if (firestoreMeals) {
        setDailyMeals(firestoreMeals);
      }
    });

    const unsubSettings = subscribeToSettings((firestoreSettings) => {
      if (firestoreSettings) {
        setSettings(firestoreSettings);
      }
    });

    const unsubChats = subscribeToChatMessages((firestoreChats) => {
      if (firestoreChats && firestoreChats.length > 0) {
        setChatMessages(firestoreChats);
      }
    });

    return () => {
      unsubMembers();
      unsubExpenses();
      unsubPayments();
      unsubDailyMeals();
      unsubSettings();
      unsubChats();
    };
  }, []);

  // Sync to localStorage as well for high availability
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`${STORAGE_PREFIX}auth_user`, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(`${STORAGE_PREFIX}auth_user`);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}role`, viewRole);
  }, [viewRole]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}tab`, activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}selected_member`, selectedMemberId);
  }, [selectedMemberId]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}members`, JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}expenses`, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}payments`, JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}daily_meals`, JSON.stringify(dailyMeals));
  }, [dailyMeals]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_PREFIX}settings`, JSON.stringify(settings));
  }, [settings]);

  // Toast trigger
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3000);
  };

  // Helper Calculations
  const totalMarketExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalDeposits = payments.reduce((sum, item) => sum + item.amount, 0);
  const currentFundBalance = totalDeposits - totalMarketExpense;

  // Meal Calculations
  const totalMessMeals = dailyMeals.reduce((sum, m) => sum + m.morning + m.lunch + (m.dinner || 0), 0) || 180;
  const effectiveTotalMeals = totalMessMeals > 0 ? totalMessMeals : 180;
  const calculatedMealRate = totalMarketExpense > 0 ? totalMarketExpense / effectiveTotalMeals : 45.5;

  // Today's Meals
  const todayMeals = dailyMeals.filter((m) => m.date === selectedDate);
  const morningEaters = todayMeals.reduce((acc, m) => acc + (m.morning > 0 ? 1 : 0), 0);
  const lunchEaters = todayMeals.reduce((acc, m) => acc + (m.lunch > 0 ? 1 : 0), 0);
  const dinnerEaters = 0;
  const dinnerOffCount = members.length;
  const todayTotalMealCount = todayMeals.reduce((sum, m) => sum + m.morning + m.lunch, 0);

  // Selected Member Specific stats
  const currentMember = members.find((m) => m.id === selectedMemberId) || members[0] || initialMembers[0];
  const memberMeals = dailyMeals.filter((m) => m.memberId === (currentMember?.id || 'm1'));
  const memberTotalMeals = memberMeals.reduce((sum, m) => sum + m.morning + m.lunch + (m.dinner || 0), 0) || 30;
  const memberTotalDeposits = payments
    .filter((p) => p.memberId === (currentMember?.id || 'm1'))
    .reduce((sum, p) => sum + p.amount, 0) || 5000;
  const memberEstimatedMealCost = Math.round(memberTotalMeals * calculatedMealRate) || 3800;
  const memberBalance = memberTotalDeposits - memberEstimatedMealCost;

  // Authentication Actions
  const login = (bpNumber: string, passwordInput: string): { success: boolean; message?: string } => {
    const cleanBp = bpNumber.trim().toUpperCase();
    const cleanPass = passwordInput.trim();

    if (!cleanBp || !cleanPass) {
      return { success: false, message: 'বিপি নম্বর এবং পাসওয়ার্ড উভয়ই প্রদান করুন।' };
    }

    // 1. Check Admin Credentials
    const adminBp = (settings.adminBpNumber || 'ADMIN-101').toUpperCase();
    const adminPass = settings.adminPassword || 'admin123';

    if ((cleanBp === adminBp || cleanBp === 'ADMIN' || cleanBp === 'ADMIN101') && cleanPass === adminPass) {
      const adminUser: AuthUser = {
        role: 'admin',
        bpNumber: settings.adminBpNumber || 'ADMIN-101',
        name: settings.managerName || 'মেস ম্যানেজার / অ্যাডমিন',
      };
      setCurrentUser(adminUser);
      setViewRole('admin');
      setActiveTab('dashboard');
      showToast(`স্বাগতম! আপনি অ্যাডমিন হিসেবে সফলভাবে লগইন করেছেন।`);
      return { success: true };
    }

    // 2. Check Member Credentials
    const foundMember = members.find((m) => {
      const memberBp = m.room.trim().toUpperCase();
      const matchesBp = memberBp === cleanBp || 
                        memberBp.replace(/[^A-Z0-9]/g, '') === cleanBp.replace(/[^A-Z0-9]/g, '');
      return matchesBp;
    });

    if (foundMember) {
      const expectedPass = foundMember.password || '123456';
      if (cleanPass === expectedPass) {
        const memberUser: AuthUser = {
          role: 'member',
          bpNumber: foundMember.room,
          memberId: foundMember.id,
          name: foundMember.name,
        };
        setCurrentUser(memberUser);
        setViewRole('member');
        setSelectedMemberId(foundMember.id);
        setActiveTab('dashboard');
        showToast(`স্বাগতম ${foundMember.name}! আপনি সফলভাবে লগইন করেছেন।`);
        return { success: true };
      } else {
        return { success: false, message: 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিয়ে পুনরায় চেষ্টা করুন।' };
      }
    }

    return { success: false, message: 'এই বিপি নম্বরে কোনো অ্যাকাউন্ট পাওয়া যায়নি।' };
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('সফলভাবে লগআউট হয়েছে!');
  };

  const updateMemberPassword = (memberId: string, newPass: string) => {
    const updated = members.map((m) =>
      m.id === memberId ? { ...m, password: newPass.trim() } : m
    );
    setMembers(updated);
    const target = updated.find((m) => m.id === memberId);
    if (target) {
      saveMemberToFirestore(target);
    }
    showToast('পাসওয়ার্ড সফলভাবে আপডেট ও ফায়ারবেসে সংরক্ষিত হয়েছে!');
  };

  // Actions with Firestore Sync
  const addMember = (data: { name: string; room?: string; phone?: string; password?: string }) => {
    if (!data.name.trim()) return;

    const colors = [
      'bg-[#d8e3fb] text-[#111c2d]',
      'bg-[#6cf8bb] text-[#00714d]',
      'bg-[#ffddb8] text-[#653e00]',
      'bg-[#e0e3e5] text-[#191c1e]',
      'bg-[#ffd8e4] text-[#31111d]',
      'bg-[#d0e8ff] text-[#003355]',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newMember: Member = {
      id: `m-${Date.now()}`,
      name: data.name.trim(),
      room: data.room?.trim() || 'BP-101',
      phone: data.phone?.trim() || '০১৭০০-০০০০০০',
      password: data.password?.trim() || '123456',
      initial: data.name.trim().charAt(0),
      avatarColor: randomColor,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    setMembers((prev) => [...prev, newMember]);
    saveMemberToFirestore(newMember);
    showToast(`নতুন সদস্য "${newMember.name}" ফায়ারবেসে যুক্ত করা হয়েছে!`);
  };

  const deleteMember = (id: string) => {
    const target = members.find((m) => m.id === id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
    deleteMemberFromFirestore(id);
    showToast(target ? `সদস্য "${target.name}" মুছে ফেলা হয়েছে` : 'সদস্য মুছে ফেলা হয়েছে');
  };

  const addExpense = (item: Omit<ExpenseItem, 'id'>) => {
    const newExp: ExpenseItem = {
      ...item,
      id: `exp-${Date.now()}`,
    };
    setExpenses((prev) => [newExp, ...prev]);
    saveExpenseToFirestore(newExp);
    showToast('বাজার খরচ সফলভাবে ফায়ারবেসে সংরক্ষিত হয়েছে!');
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    deleteExpenseFromFirestore(id);
    showToast('খরচ মুছে ফেলা হয়েছে');
  };

  const addPayment = (item: Omit<PaymentRecord, 'id'>) => {
    const newPay: PaymentRecord = {
      ...item,
      id: `pay-${Date.now()}`,
    };
    setPayments((prev) => [newPay, ...prev]);
    savePaymentToFirestore(newPay);
    showToast('টাকা জমা সফলভাবে ফায়ারবেসে সংরক্ষিত হয়েছে!');
  };

  const saveDailyMeal = (record: { memberId: string; date: string; morning: number; lunch: number; dinner?: number }) => {
    const newRecord: DailyMealRecord = {
      id: `dm-${record.memberId}-${record.date}`,
      dinner: 0,
      ...record,
    };
    setDailyMeals((prev) => {
      const filtered = prev.filter((r) => !(r.memberId === record.memberId && r.date === record.date));
      return [newRecord, ...filtered];
    });
    saveDailyMealToFirestore(newRecord);
    showToast('মিল এন্ট্রি ফায়ারবেসে সেভ করা হয়েছে!');
  };

  const toggleMemberStatus = (memberId: string) => {
    let updatedMember: Member | undefined;
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === memberId) {
          updatedMember = { ...m, status: m.status === 'active' ? 'inactive' : 'active' };
          return updatedMember;
        }
        return m;
      })
    );
    if (updatedMember) {
      saveMemberToFirestore(updatedMember);
    }
  };

  const updateSettings = (newSettings: MessSettings) => {
    setSettings(newSettings);
    saveSettingsToFirestore(newSettings);
    showToast('মেস সেটিংস ফায়ারবেসে সেভ করা হয়েছে!');
  };

  // Chat Actions
  const sendChatMessage = (text: string, type: 'text' | 'announcement' | 'meal_request' = 'text') => {
    if (!text.trim()) return;

    const newMessage: ChatMessage = {
      id: `chat-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      senderId: currentUser?.role === 'admin' ? 'admin' : (currentUser?.memberId || currentUser?.bpNumber || 'guest'),
      senderName: currentUser?.name || 'ব্যবহারকারী',
      senderRole: currentUser?.role || 'member',
      senderBp: currentUser?.bpNumber,
      text: text.trim(),
      createdAt: Date.now(),
      type,
    };

    setChatMessages((prev) => [...prev, newMessage]);
    sendChatMessageToFirestore(newMessage);
  };

  const deleteChatMessage = (messageId: string) => {
    setChatMessages((prev) => prev.filter((m) => m.id !== messageId));
    deleteChatMessageFromFirestore(messageId);
    showToast('মেসেজ মুছে ফেলা হয়েছে');
  };

  const resetAllData = () => {
    setMembers(initialMembers);
    setExpenses(initialExpenses);
    setPayments(initialPayments);
    setDailyMeals(initialDailyMeals);
    setSettings(initialSettings);
    seedInitialDataIfEmpty(
      initialMembers,
      initialExpenses,
      initialPayments,
      initialDailyMeals,
      initialSettings
    );
    showToast('সমস্ত ডাটা ডিফল্ট অবস্থায় রিসেট করা হয়েছে!');
  };

  return {
    viewRole,
    setViewRole,
    activeTab,
    setActiveTab,
    selectedMemberId,
    setSelectedMemberId,
    selectedDate,
    setSelectedDate,
    members,
    setMembers,
    expenses,
    payments,
    dailyMeals,
    settings,
    setSettings: updateSettings,
    chatMessages,
    sendChatMessage,
    deleteChatMessage,
    notifications,
    setNotifications,
    isQuickAddOpen,
    setIsQuickAddOpen,
    quickAddType,
    setQuickAddType,
    isFilterOpen,
    setIsFilterOpen,
    toastMessage,
    showToast,
    // Calculated
    totalMarketExpense,
    totalDeposits,
    currentFundBalance,
    totalMessMeals,
    calculatedMealRate,
    morningEaters,
    lunchEaters,
    dinnerEaters,
    dinnerOffCount,
    todayTotalMealCount,
    currentMember,
    memberTotalMeals,
    memberTotalDeposits,
    memberEstimatedMealCost,
    memberBalance,
    // Auth & Actions
    currentUser,
    setCurrentUser,
    login,
    logout,
    updateMemberPassword,
    addMember,
    deleteMember,
    addExpense,
    deleteExpense,
    addPayment,
    saveDailyMeal,
    toggleMemberStatus,
    resetAllData,
  };
}

export type MessDataContextType = ReturnType<typeof useMessData>;

export type MealTime = 'morning' | 'lunch';

export interface Member {
  id: string;
  name: string;
  room: string; // BP number e.g. BP-101
  phone: string;
  avatarColor: string;
  initial: string;
  status: 'active' | 'inactive';
  joinedDate: string;
  password?: string;
}

export interface AuthUser {
  role: 'admin' | 'member';
  bpNumber: string;
  memberId?: string;
  name: string;
}

export interface MealCount {
  morning: number; // 0 (মিল বন্ধ), 0.5, 1, 1.5, 2
  lunch: number;
  dinner?: number;
}

export interface DailyMealRecord {
  id: string;
  date: string; // YYYY-MM-DD
  memberId: string;
  morning: number;
  lunch: number;
  dinner?: number;
}

export interface ExpenseItem {
  id: string;
  date: string; // YYYY-MM-DD
  buyerId?: string;
  description: string;
  amount: number;
  mealTags?: ('সকাল' | 'দুপুর')[];
  category?: string;
}

export interface PaymentRecord {
  id: string;
  date: string; // YYYY-MM-DD
  memberId: string;
  amount: number;
  method: 'ক্যাশ' | 'বিকাশ' | 'ব্যাংক' | 'নগদ';
  note?: string;
  status: 'অনুমোদিত' | 'অপেক্ষমান';
}

export interface MessSettings {
  messName: string;
  subtitle: string;
  currentMonth: string;
  managerName: string;
  managerPhone: string;
  adminBpNumber?: string;
  adminPassword?: string;
  fixedCosts: {
    id: string;
    name: string;
    amount: number;
  }[];
}

export type ViewRole = 'admin' | 'member';

export type NavigationTab = 
  | 'dashboard'
  | 'meals'
  | 'expenses'
  | 'payments'
  | 'chat'
  | 'reports'
  | 'settings';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'admin' | 'member';
  senderBp?: string;
  text: string;
  createdAt: number;
  type?: 'text' | 'announcement' | 'meal_request' | 'expense_alert';
}

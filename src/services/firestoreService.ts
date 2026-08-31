import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Member, ExpenseItem, PaymentRecord, DailyMealRecord, MessSettings, ChatMessage } from '../types';

// Collections
const COLLECTIONS = {
  MEMBERS: 'members',
  EXPENSES: 'expenses',
  PAYMENTS: 'payments',
  DAILY_MEALS: 'daily_meals',
  SETTINGS: 'settings',
  CHATS: 'chats',
};

// 1. Members
export function subscribeToMembers(
  onUpdate: (members: Member[]) => void,
  onError?: (err: any) => void
) {
  try {
    const colRef = collection(db, COLLECTIONS.MEMBERS);
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: Member[] = [];
        snapshot.forEach((d) => {
          const data = d.data() as Member;
          list.push({ ...data, id: d.id });
        });
        if (list.length > 0) {
          onUpdate(list);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, COLLECTIONS.MEMBERS);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.MEMBERS);
    return () => {};
  }
}

export async function saveMemberToFirestore(member: Member) {
  try {
    await setDoc(doc(db, COLLECTIONS.MEMBERS, member.id), member);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.MEMBERS}/${member.id}`);
  }
}

export async function deleteMemberFromFirestore(memberId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.MEMBERS, memberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTIONS.MEMBERS}/${memberId}`);
  }
}

// 2. Expenses
export function subscribeToExpenses(
  onUpdate: (expenses: ExpenseItem[]) => void,
  onError?: (err: any) => void
) {
  try {
    const colRef = collection(db, COLLECTIONS.EXPENSES);
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: ExpenseItem[] = [];
        snapshot.forEach((d) => {
          const data = d.data() as ExpenseItem;
          list.push({ ...data, id: d.id });
        });
        if (list.length > 0) {
          // Sort by date descending
          list.sort((a, b) => b.date.localeCompare(a.date));
          onUpdate(list);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, COLLECTIONS.EXPENSES);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.EXPENSES);
    return () => {};
  }
}

export async function saveExpenseToFirestore(expense: ExpenseItem) {
  try {
    await setDoc(doc(db, COLLECTIONS.EXPENSES, expense.id), expense);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.EXPENSES}/${expense.id}`);
  }
}

export async function deleteExpenseFromFirestore(expenseId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.EXPENSES, expenseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTIONS.EXPENSES}/${expenseId}`);
  }
}

// 3. Payments
export function subscribeToPayments(
  onUpdate: (payments: PaymentRecord[]) => void,
  onError?: (err: any) => void
) {
  try {
    const colRef = collection(db, COLLECTIONS.PAYMENTS);
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: PaymentRecord[] = [];
        snapshot.forEach((d) => {
          const data = d.data() as PaymentRecord;
          list.push({ ...data, id: d.id });
        });
        if (list.length > 0) {
          list.sort((a, b) => b.date.localeCompare(a.date));
          onUpdate(list);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, COLLECTIONS.PAYMENTS);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.PAYMENTS);
    return () => {};
  }
}

export async function savePaymentToFirestore(payment: PaymentRecord) {
  try {
    await setDoc(doc(db, COLLECTIONS.PAYMENTS, payment.id), payment);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.PAYMENTS}/${payment.id}`);
  }
}

// 4. Daily Meals
export function subscribeToDailyMeals(
  onUpdate: (dailyMeals: DailyMealRecord[]) => void,
  onError?: (err: any) => void
) {
  try {
    const colRef = collection(db, COLLECTIONS.DAILY_MEALS);
    return onSnapshot(
      colRef,
      (snapshot) => {
        const list: DailyMealRecord[] = [];
        snapshot.forEach((d) => {
          const data = d.data() as DailyMealRecord;
          list.push({ ...data, id: d.id });
        });
        if (list.length > 0) {
          onUpdate(list);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, COLLECTIONS.DAILY_MEALS);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.DAILY_MEALS);
    return () => {};
  }
}

export async function saveDailyMealToFirestore(meal: DailyMealRecord) {
  try {
    await setDoc(doc(db, COLLECTIONS.DAILY_MEALS, meal.id), meal);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.DAILY_MEALS}/${meal.id}`);
  }
}

// 5. Settings
export function subscribeToSettings(
  onUpdate: (settings: MessSettings) => void,
  onError?: (err: any) => void
) {
  try {
    const docRef = doc(db, COLLECTIONS.SETTINGS, 'current_config');
    return onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as MessSettings;
          onUpdate(data);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `${COLLECTIONS.SETTINGS}/current_config`);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${COLLECTIONS.SETTINGS}/current_config`);
    return () => {};
  }
}

export async function saveSettingsToFirestore(settings: MessSettings) {
  try {
    await setDoc(doc(db, COLLECTIONS.SETTINGS, 'current_config'), settings);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.SETTINGS}/current_config`);
  }
}

// 6. Live Chat Messages
export function subscribeToChatMessages(
  onUpdate: (messages: ChatMessage[]) => void,
  onError?: (err: any) => void
) {
  try {
    const q = query(
      collection(db, COLLECTIONS.CHATS),
      orderBy('createdAt', 'asc'),
      limit(100)
    );
    return onSnapshot(
      q,
      (snapshot) => {
        const list: ChatMessage[] = [];
        snapshot.forEach((d) => {
          const data = d.data() as ChatMessage;
          list.push({ ...data, id: d.id });
        });
        onUpdate(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, COLLECTIONS.CHATS);
        if (onError) onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.CHATS);
    return () => {};
  }
}

export async function sendChatMessageToFirestore(message: ChatMessage) {
  try {
    await setDoc(doc(db, COLLECTIONS.CHATS, message.id), message);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.CHATS}/${message.id}`);
  }
}

export async function deleteChatMessageFromFirestore(messageId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.CHATS, messageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTIONS.CHATS}/${messageId}`);
  }
}

// Initial Sync / Seed Helper to ensure Firestore has all base data on first start
export async function seedInitialDataIfEmpty(
  initMembers: Member[],
  initExpenses: ExpenseItem[],
  initPayments: PaymentRecord[],
  initMeals: DailyMealRecord[],
  initSettings: MessSettings
) {
  try {
    // Save Settings
    await setDoc(doc(db, COLLECTIONS.SETTINGS, 'current_config'), initSettings, { merge: true });

    // Ensure member records in Firestore
    for (const m of initMembers) {
      await setDoc(doc(db, COLLECTIONS.MEMBERS, m.id), m, { merge: true });
    }

    // Ensure initial expenses
    for (const e of initExpenses) {
      await setDoc(doc(db, COLLECTIONS.EXPENSES, e.id), e, { merge: true });
    }

    // Ensure initial payments
    for (const p of initPayments) {
      await setDoc(doc(db, COLLECTIONS.PAYMENTS, p.id), p, { merge: true });
    }

    // Ensure initial meals
    for (const m of initMeals) {
      await setDoc(doc(db, COLLECTIONS.DAILY_MEALS, m.id), m, { merge: true });
    }
  } catch (e) {
    console.warn('Initial Firestore seed non-blocking warning:', e);
  }
}

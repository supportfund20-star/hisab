import { useState } from 'react';
import { useMessData } from './hooks/useMessData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DashboardAdmin } from './components/DashboardAdmin';
import { DashboardMember } from './components/DashboardMember';
import { ExpenseManagement } from './components/ExpenseManagement';
import { MealManagement } from './components/MealManagement';
import { PaymentManagement } from './components/PaymentManagement';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { QuickAddModal } from './components/QuickAddModal';
import { FilterModal } from './components/FilterModal';
import { Toast } from './components/Toast';
import { LoginView } from './components/LoginView';
import { HomePage } from './components/HomePage';
import { ChatView } from './components/ChatView';

export default function App() {
  const {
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
    setSettings,
    chatMessages,
    sendChatMessage,
    deleteChatMessage,
    notifications,
    isQuickAddOpen,
    setIsQuickAddOpen,
    quickAddType,
    setQuickAddType,
    isFilterOpen,
    setIsFilterOpen,
    toastMessage,
    // Calculated
    totalMarketExpense,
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
    login,
    logout,
    addMember,
    deleteMember,
    addExpense,
    deleteExpense,
    addPayment,
    saveDailyMeal,
    toggleMemberStatus,
    resetAllData,
  } = useMessData();

  // Navigation mode for public website vs login vs dashboard app
  const [isLoginViewActive, setIsLoginViewActive] = useState(false);
  const [isShowingWebsite, setIsShowingWebsite] = useState(false);

  // If user is not logged in:
  if (!currentUser) {
    if (isLoginViewActive) {
      return (
        <LoginView 
          onLogin={(bp, pass) => {
            const res = login(bp, pass);
            if (res.success) {
              setIsLoginViewActive(false);
            }
            return res;
          }} 
          members={members} 
          settings={settings}
          onBackToHome={() => setIsLoginViewActive(false)}
        />
      );
    }

    // Default Public Homepage for Visitors
    return (
      <HomePage
        onGoToLogin={() => setIsLoginViewActive(true)}
        onQuickLogin={(bp, pass) => {
          login(bp, pass);
        }}
        members={members}
        settings={settings}
        dailyMeals={dailyMeals}
        expenses={expenses}
        payments={payments}
        calculatedMealRate={calculatedMealRate}
        totalMarketExpense={totalMarketExpense}
        totalMessMeals={totalMessMeals}
        morningEaters={morningEaters}
        lunchEaters={lunchEaters}
        todayTotalMealCount={todayTotalMealCount}
        currentFundBalance={currentFundBalance}
        isLoggedIn={false}
      />
    );
  }

  // If user is logged in but chose to view public website:
  if (isShowingWebsite) {
    return (
      <HomePage
        onGoToLogin={() => setIsShowingWebsite(false)}
        onQuickLogin={(bp, pass) => login(bp, pass)}
        members={members}
        settings={settings}
        dailyMeals={dailyMeals}
        expenses={expenses}
        payments={payments}
        calculatedMealRate={calculatedMealRate}
        totalMarketExpense={totalMarketExpense}
        totalMessMeals={totalMessMeals}
        morningEaters={morningEaters}
        lunchEaters={lunchEaters}
        todayTotalMealCount={todayTotalMealCount}
        currentFundBalance={currentFundBalance}
        isLoggedIn={true}
        onGoToDashboard={() => setIsShowingWebsite(false)}
      />
    );
  }

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return viewRole === 'admin' ? 'ড্যাশবোর্ড ওভারভিউ' : 'সদস্য ড্যাশবোর্ড';
      case 'meals':
        return 'মিল ম্যানেজমেন্ট';
      case 'expenses':
        return 'বাজার খরচ ও পেমেন্ট';
      case 'payments':
        return 'পেমেন্ট ও জমা ট্র্যাকিং';
      case 'chat':
        return 'মেস চ্যাট ও নোটিশ বোর্ড';
      case 'reports':
        return 'মাসিক রিপোর্ট ও হিসাব';
      case 'settings':
        return 'মেস সেটিংস ও সদস্য তালিকা';
      default:
        return 'আমাদের মেস';
    }
  };

  const handleOpenAddMember = () => {
    setQuickAddType('member');
    setIsQuickAddOpen(true);
  };

  const handleOpenQuickAdd = () => {
    setQuickAddType('expense');
    setIsQuickAddOpen(true);
  };

  return (
    <div id="amader-mess-app" className="flex h-screen overflow-hidden bg-[#f7f9fb] font-bengali text-[#191c1e]">
      {/* Desktop Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        viewRole={viewRole}
        setViewRole={setViewRole}
        onOpenQuickAdd={handleOpenQuickAdd}
        members={members}
        selectedMemberId={selectedMemberId}
        setSelectedMemberId={setSelectedMemberId}
        currentUser={currentUser}
        onLogout={logout}
        onViewWebsite={() => setIsShowingWebsite(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col w-full md:ml-[260px] h-screen overflow-hidden">
        {/* Top Header */}
        <Header
          title={getPageTitle()}
          viewRole={viewRole}
          setViewRole={setViewRole}
          notifications={notifications}
          currentMember={currentMember}
          onOpenQuickAdd={handleOpenQuickAdd}
          currentUser={currentUser}
          onLogout={logout}
          onViewWebsite={() => setIsShowingWebsite(true)}
        />

        {/* Scrollable Main Canvas */}
        <main 
          id="main-scroll-canvas"
          className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-[#f7f9fb] pb-24 md:pb-8"
        >
          <div className="max-w-[1280px] mx-auto">
            {activeTab === 'dashboard' && (
              <>
                {viewRole === 'admin' ? (
                  <DashboardAdmin
                    members={members}
                    expenses={expenses}
                    dailyMeals={dailyMeals}
                    totalMarketExpense={totalMarketExpense}
                    currentFundBalance={currentFundBalance}
                    todayTotalMealCount={todayTotalMealCount}
                    morningEaters={morningEaters}
                    lunchEaters={lunchEaters}
                    dinnerEaters={dinnerEaters}
                    dinnerOffCount={dinnerOffCount}
                    setActiveTab={setActiveTab}
                    onOpenQuickAdd={handleOpenQuickAdd}
                    onOpenAddMember={handleOpenAddMember}
                  />
                ) : (
                  <DashboardMember
                    currentMember={currentMember}
                    memberTotalMeals={memberTotalMeals}
                    memberTotalDeposits={memberTotalDeposits}
                    memberEstimatedMealCost={memberEstimatedMealCost}
                    memberBalance={memberBalance}
                    calculatedMealRate={calculatedMealRate}
                    totalMessMeals={totalMessMeals}
                    totalMarketExpense={totalMarketExpense}
                    setActiveTab={setActiveTab}
                    onOpenDeposit={() => {
                      setQuickAddType('payment');
                      setIsQuickAddOpen(true);
                    }}
                  />
                )}
              </>
            )}

            {activeTab === 'meals' && (
              <MealManagement
                members={members}
                dailyMeals={dailyMeals}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                onSaveDailyMeal={saveDailyMeal}
                onToggleStatus={toggleMemberStatus}
                onOpenFilter={() => setIsFilterOpen(true)}
                viewRole={viewRole}
              />
            )}

            {activeTab === 'expenses' && (
              <ExpenseManagement
                members={members}
                expenses={expenses}
                payments={payments}
                onAddExpense={addExpense}
                onDeleteExpense={deleteExpense}
                onAddPayment={addPayment}
                onOpenFilter={() => setIsFilterOpen(true)}
                setActiveTab={setActiveTab}
                viewRole={viewRole}
              />
            )}

            {activeTab === 'payments' && (
              <PaymentManagement
                members={members}
                payments={payments}
                onAddPayment={addPayment}
                onOpenQuickAdd={() => {
                  setQuickAddType('payment');
                  setIsQuickAddOpen(true);
                }}
                viewRole={viewRole}
              />
            )}

            {activeTab === 'chat' && (
              <ChatView
                currentUser={currentUser}
                members={members}
                chatMessages={chatMessages}
                onSendMessage={sendChatMessage}
                onDeleteMessage={deleteChatMessage}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsView
                members={members}
                expenses={expenses}
                payments={payments}
                dailyMeals={dailyMeals}
                settings={settings}
                calculatedMealRate={calculatedMealRate}
                totalMarketExpense={totalMarketExpense}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                setSettings={setSettings}
                members={members}
                setMembers={setMembers}
                onAddMember={addMember}
                onDeleteMember={deleteMember}
                onResetData={resetAllData}
                viewRole={viewRole}
              />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Quick Add Modal */}
      <QuickAddModal
        key={`quick-modal-${isQuickAddOpen ? quickAddType : 'closed'}`}
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        members={members}
        initialTab={quickAddType}
        onAddExpense={addExpense}
        onAddPayment={addPayment}
        onSaveDailyMeal={saveDailyMeal}
        onAddMember={addMember}
      />

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}

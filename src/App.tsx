import { useState, useCallback, useEffect } from 'react';
import { MobilePhoneShell } from './components/layout/MobilePhoneShell';
import { TopHeader } from './components/layout/TopHeader';
import { BottomNav } from './components/layout/BottomNav';
import { SidebarDrawer } from './components/layout/SidebarDrawer';
import { SplashScreen } from './components/layout/SplashScreen';
import { HomeView } from './features/home/HomeView';
import { WalletView } from './features/wallet/WalletView';
import { ServicesView } from './features/services/ServicesView';
import { InboxView } from './features/inbox/InboxView';
import { ProfileView } from './features/profile/ProfileView';
import { AuthView, type AuthUser } from './features/auth/AuthView';
import { CitizenDetailsFormModal } from './features/forms/CitizenDetailsFormModal';
import { INITIAL_NOTIFICATIONS } from './data/mockGovData';
import {
  deleteComparisonApi,
  fetchUserStateApi,
  saveComparisonApi,
  toggleSavedServiceApi,
  updateUserProfileApi,
} from './services/api';
import type {
  GovNotification,
  Language,
  SavedComparison,
  TabId,
} from './types/civicard';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('civicard_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });
  const [notifications, setNotifications] = useState<GovNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [showCitizenForm, setShowCitizenForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('civicard_favorites');
      return raw ? (JSON.parse(raw) as string[]) : ['cra-tax'];
    } catch {
      return ['cra-tax'];
    }
  });

  const [savedComparisons, setSavedComparisons] = useState<SavedComparison[]>(
    () => {
      try {
        const raw = localStorage.getItem('civicard_saved_comparisons');
        return raw ? (JSON.parse(raw) as SavedComparison[]) : [];
      } catch {
        return [];
      }
    }
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    try {
      localStorage.setItem('civicard_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('civicard_favorites', JSON.stringify(favoriteIds));
    } catch {
      // ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'civicard_saved_comparisons',
        JSON.stringify(savedComparisons)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [savedComparisons]);

  useEffect(() => {
    if (!authUser?.email) return;
    let cancelled = false;
    void fetchUserStateApi(authUser.email).then((state) => {
      if (!state || cancelled) return;
      setFavoriteIds(state.savedServices);
      setSavedComparisons(state.comparisons);
    });
    return () => {
      cancelled = true;
    };
  }, [authUser?.email]);

  const handleToggleFavorite = (serviceId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
    if (authUser?.email) {
      void toggleSavedServiceApi(authUser.email, serviceId).then((res) => {
        if (res?.savedServices) {
          setFavoriteIds(res.savedServices);
        }
      });
    }
  };

  const handleSaveComparison = (title: string, serviceIds: string[]) => {
    const key = [...serviceIds].sort().join('|');
    const newId = `cmp-${Date.now()}`;
    const createdAt = new Date().toLocaleDateString();
    setSavedComparisons((prev) => {
      const exists = prev.some((c) => [...c.serviceIds].sort().join('|') === key);
      if (exists) return prev;
      return [
        {
          id: newId,
          title,
          serviceIds,
          createdAt,
        },
        ...prev,
      ];
    });
    if (authUser?.email) {
      void saveComparisonApi({
        email: authUser.email,
        id: newId,
        title,
        serviceIds,
        createdAt,
      }).then((res) => {
        if (res?.comparisons) {
          setSavedComparisons(res.comparisons);
        }
      });
    }
  };

  const handleRemoveComparison = (comparisonId: string) => {
    setSavedComparisons((prev) => prev.filter((c) => c.id !== comparisonId));
    if (authUser?.email) {
      void deleteComparisonApi(authUser.email, comparisonId).then((res) => {
        if (res?.comparisons) {
          setSavedComparisons(res.comparisons);
        }
      });
    }
  };

  const handleUpdateCitizenDetails = (next: AuthUser) => {
    const currentEmail = authUser?.email || next.email;
    setAuthUser(next);
    void updateUserProfileApi({
      currentEmail,
      email: next.email,
      fullName: next.fullName,
      province: next.province,
    }).then((res) => {
      if (res?.user) {
        setAuthUser(res.user);
      }
    });
  };

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleOpenQuickService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveTab('services');
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const handleDismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <MobilePhoneShell darkMode={darkMode}>
      {showSplash && (
        <SplashScreen
          language={language}
          darkMode={darkMode}
          onFinish={handleSplashFinish}
        />
      )}
      <TopHeader
        language={language}
        onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'fr' : 'en'))}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onOpenMenu={authUser ? () => setSidebarOpen(true) : undefined}
      />

      {!authUser ? (
        <AuthView
          language={language}
          darkMode={darkMode}
          onAuthenticated={(user) => {
            setAuthUser(user);
            setActiveTab('home');
          }}
        />
      ) : (
        <>
          <main className="flex-1 overflow-y-auto no-scrollbar relative">
            <div key={activeTab} className="animate-tab-enter">
              {activeTab === 'home' && (
              <HomeView
                language={language}
                darkMode={darkMode}
                citizenName={authUser.fullName}
                citizenProvince={authUser.province}
                favoriteIds={favoriteIds}
                comparisonsCount={savedComparisons.length}
                readNoticesCount={notifications.filter((n) => n.read).length}
                totalNoticesCount={notifications.length}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={setActiveTab}
                onOpenQuickService={handleOpenQuickService}
                onOpenCitizenForm={() => setShowCitizenForm(true)}
              />
            )}

            {activeTab === 'wallet' && (
              <WalletView language={language} darkMode={darkMode} />
            )}

            {activeTab === 'services' && (
              <ServicesView
                language={language}
                darkMode={darkMode}
                initialServiceId={selectedServiceId}
                onClearInitialService={() => setSelectedServiceId(null)}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                savedComparisons={savedComparisons}
                onSaveComparison={handleSaveComparison}
                onRemoveComparison={handleRemoveComparison}
              />
            )}

            {activeTab === 'inbox' && (
              <InboxView
                language={language}
                darkMode={darkMode}
                citizenName={authUser.fullName}
                citizenProvince={authUser.province}
                notifications={notifications}
                onMarkRead={handleMarkRead}
                onMarkAllRead={handleMarkAllRead}
                onDismissNotification={handleDismissNotification}
                onTriggerPassportRenewal={() =>
                  handleOpenQuickService('passport-renew')
                }
                onOpenCitizenForm={() => setShowCitizenForm(true)}
                onSignOut={() => setAuthUser(null)}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                language={language}
                darkMode={darkMode}
                citizenName={authUser.fullName}
                citizenEmail={authUser.email}
                citizenProvince={authUser.province}
                onUpdateProfile={handleUpdateCitizenDetails}
                onToggleLanguage={() =>
                  setLanguage((l) => (l === 'en' ? 'fr' : 'en'))
                }
                onToggleDarkMode={() => setDarkMode((d) => !d)}
                onSignOut={() => setAuthUser(null)}
              />
            )}
            </div>
          </main>

          {showCitizenForm && (
            <CitizenDetailsFormModal
              language={language}
              darkMode={darkMode}
              initialName={authUser.fullName}
              initialEmail={authUser.email}
              initialProvince={authUser.province}
              onClose={() => setShowCitizenForm(false)}
              onSubmitSuccess={(data) =>
                handleUpdateCitizenDetails({
                  fullName: data.fullName,
                  email: data.email,
                  province: data.province,
                })
              }
            />
          )}

          <BottomNav
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            unreadCount={unreadCount}
            language={language}
            darkMode={darkMode}
          />

          <SidebarDrawer
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            unreadCount={unreadCount}
            language={language}
            onToggleLanguage={() =>
              setLanguage((l) => (l === 'en' ? 'fr' : 'en'))
            }
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            citizenName={authUser.fullName}
            citizenProvince={authUser.province}
            onOpenCitizenForm={() => setShowCitizenForm(true)}
            onSignOut={() => {
              setSidebarOpen(false);
              setAuthUser(null);
            }}
          />
        </>
      )}
    </MobilePhoneShell>
  );
}

export default App;

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { khelHubTheme } from './theme/themeConfig';
import { AuthProvider } from './context/AuthContext';
import { LocaleProvider } from './context/LocaleContext';
import { NotificationProvider } from './context/NotificationContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { NotificationDrawer } from './components/NotificationDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { MatchesPage } from './pages/MatchesPage';
import { TournamentsPage } from './pages/TournamentsPage';
import { TeamsPage } from './pages/TeamsPage';
import { WatchPage } from './pages/WatchPage';
import { CommunityPage } from './pages/CommunityPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { NewsPage } from './pages/NewsPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { OrganizationDashboardPage } from './pages/OrganizationDashboardPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { ProfilePage } from './pages/ProfilePage';
import { PathwaysPage } from './pages/PathwaysPage';

export function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalDefaultTab, setAuthModalDefaultTab] = useState('login');

  const handleOpenAuthModal = (tab = 'login') => {
    setAuthModalDefaultTab(tab);
    setAuthModalOpen(true);
  };

  return (
    <ConfigProvider theme={khelHubTheme}>
      <AuthProvider>
        <LocaleProvider>
          <NotificationProvider>
            <BrowserRouter>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#F4F0E6' }}>
                <Navbar onOpenAuthModal={handleOpenAuthModal} />

                <main style={{ flex: 1 }}>
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <HomePage
                          onOpenAuthModal={handleOpenAuthModal}
                          onOpenOrganizeMatch={() => window.location.assign('/matches')}
                        />
                      }
                    />
                    <Route path="/discover" element={<DiscoverPage />} />
                    <Route path="/matches" element={<MatchesPage />} />
                    <Route path="/tournaments" element={<TournamentsPage />} />
                    <Route path="/teams" element={<TeamsPage />} />
                    <Route path="/watch" element={<WatchPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/facilities" element={<FacilitiesPage />} />
                    <Route path="/marketplace" element={<MarketplacePage />} />
                    <Route path="/pathways" element={<PathwaysPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/dashboard" element={<UserDashboardPage />} />
                    <Route path="/organization/:role" element={<OrganizationDashboardPage />} />
                    <Route path="/admin" element={<AdminPanelPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>

                <Footer />

                {/* Global Modals & Drawers */}
                <AuthModal
                  open={authModalOpen}
                  onClose={() => setAuthModalOpen(false)}
                  defaultTab={authModalDefaultTab}
                />
                <NotificationDrawer />
              </div>
            </BrowserRouter>
          </NotificationProvider>
        </LocaleProvider>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;

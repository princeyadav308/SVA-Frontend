import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { DashboardLayout } from './components/DashboardLayout';
import { LiveFeedPage } from './components/LiveFeedPage';
import { AlertsPage } from './components/AlertsPage';
import { VesselDetailsPage } from './components/VesselDetailsPage';
import { ReportsPage } from './components/ReportsPage';
import { AnalyticsPage } from './components/AnalyticsPage';
import { SettingsPage } from './components/SettingsPage';
import { Toaster } from './components/ui/sonner';

type Page = 'login' | 'dashboard' | 'live-feed' | 'alerts' | 'vessel-details' | 'reports' | 'analytics' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const handleNavigate = (page: string) => {
    if (page === 'dashboard') {
      setCurrentPage('dashboard');
    } else if (page === 'live-feed') {
      setCurrentPage('live-feed');
    } else if (page === 'alerts') {
      setCurrentPage('alerts');
    } else if (page === 'vessels') {
      setCurrentPage('vessel-details');
    } else if (page === 'reports') {
      setCurrentPage('reports');
    } else if (page === 'analytics') {
      setCurrentPage('analytics');
    } else if (page === 'settings') {
      setCurrentPage('settings');
    }
  };

  const handleLogin = () => {
    setCurrentPage('dashboard');
  };

  const handleBack = () => {
    setCurrentPage('dashboard');
  };

  return (
    <div className="size-full">
      {currentPage === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      {currentPage === 'dashboard' && (
        <DashboardLayout onNavigate={handleNavigate} />
      )}
      {currentPage === 'live-feed' && (
        <LiveFeedPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'alerts' && (
        <AlertsPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'vessel-details' && (
        <VesselDetailsPage onBack={handleBack} />
      )}
      {currentPage === 'reports' && (
        <ReportsPage onBack={handleBack} />
      )}
      {currentPage === 'analytics' && (
        <AnalyticsPage onNavigate={handleNavigate} />
      )}
      {currentPage === 'settings' && (
        <SettingsPage onBack={handleBack} />
      )}
      <Toaster />
    </div>
  );
}

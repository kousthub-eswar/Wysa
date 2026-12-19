import React from 'react';
import { ReflectionProvider, useReflectionStore } from './state/useReflectionStore';
import { AppShell } from './components/layout/AppShell';
import { HowInsightsWorkModal } from './components/trust/HowInsightsWorkModal';
import { Toast } from './components/common/Toast';
import { ReflectionHub } from './pages/ReflectionHub';
import { ArchivePage } from './pages/ArchivePage';
import { PreferencesPage } from './pages/PreferencesPage';
import { ProductMetricsPage } from './pages/ProductMetricsPage';

function AppContent() {
  const { activeNav } = useReflectionStore();

  return (
    <AppShell>
      {activeNav === 'reports' && <ReflectionHub />}
      {activeNav === 'archive' && <ArchivePage />}
      {activeNav === 'preferences' && <PreferencesPage />}
      {activeNav === 'metrics' && <ProductMetricsPage />}
      <HowInsightsWorkModal />
      <Toast />
    </AppShell>
  );
}

export default function App() {
  return (
    <ReflectionProvider>
      <AppContent />
    </ReflectionProvider>
  );
}

import { lazy, Suspense, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Sidebar from './components/ui/SideBar.tsx';
import TopNavBar from './components/ui/TopBar.tsx'; // Make sure to import the TopNavBar

const DashboardPage = lazy(() => import('./pages/DashboardPage.tsx'));
const PermitsPage = lazy(() => import('./pages/PermitsPage.tsx'));
const PermitDetailPage = lazy(() => import('./components/PermitPage/PermitDetailPage.tsx'));
const FormsPage = lazy(() => import('./pages/FormsPage.tsx'));
const ClientsPage = lazy(() => import('./pages/ClientsPage.tsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.tsx'));
const PaymentsPage = lazy(() => import('./pages/PaymentsPage.tsx'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage.tsx'));

function PageLoader() {
  return (
    <div role="status" aria-live="polite" className="flex justify-center p-8">
      <span className="sr-only">Loading page</span>
      <div aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

function App() {
  // Logic to handle mobile sidebar toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen w-full bg-slate-50">

        {/* 1. Sidebar receives the mobile state and the setter to close itself */}
        <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

        {/* 2. Main Wrapper: flex-col ensures TopNavBar is on top of the content */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* 3. TopNavBar receives the function to open the mobile menu */}
          <TopNavBar onMenuClick={() => setIsMobileMenuOpen(true)} isMobileMenuOpen={isMobileMenuOpen} />

          {/* 4. Content Area: flex-1 fills remaining vertical space */}
          <main className="flex-1 bg-white p-4 lg:p-8 overflow-auto">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/permits" element={<PermitsPage />} />
                <Route path="/permits/:id" element={<PermitDetailPage />} />
                <Route path="/forms" element={<FormsPage />} />
                <Route path="/clients" element={<ClientsPage />} />
                <Route path="/payments" element={<PaymentsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </Suspense>
          </main>
        </div>

      </div>
    </Router>
  );
}

export default App;

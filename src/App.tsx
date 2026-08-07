import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Sidebar from './components/ui/SideBar.tsx';
import TopNavBar from './components/ui/TopBar.tsx'; // Make sure to import the TopNavBar
import DashboardPage from './pages/DashboardPage.tsx';
import PermitsPage from './pages/PermitsPage.tsx';
import PermitDetailPage from './components/PermitPage/PermitDetailPage.tsx';
import FormsPage from './pages/FormsPage.tsx';
import ClientsPage from './pages/ClientsPage.tsx';
import SettingsPage from './pages/SettingsPage.tsx';
import PaymentsPage from './pages/PaymentsPage.tsx';
import NotificationsPage from './pages/NotificationsPage.tsx';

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
          </main>
        </div>

      </div>
    </Router>
  );
}

export default App;

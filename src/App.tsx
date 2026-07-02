import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Sidebar from './components/SideBar.js';
import TopNavBar from './components/TopBar.js'; // Make sure to import the TopNavBar
import DashboardPage from './pages/DashboardPage.js';
import PermitsPage from './pages/PermitsPage.js';
import FormsPage from './pages/FormsPage.js';
import ClientsPage from './pages/ClientsPage.js';
import SettingsPage from './pages/SettingsPage.js';
import PaymentsPage from './pages/PaymentsPage.js';
import NotificationsPage from './pages/NotificationsPage.js';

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

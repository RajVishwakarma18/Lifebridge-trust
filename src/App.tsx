import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { DonatePage } from './pages/DonatePage';
import { VolunteerPage } from './pages/VolunteerPage';
import { ReportIssuePage } from './pages/ReportIssuePage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { WorksPage } from './pages/WorksPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { GalleryPage } from './pages/GalleryPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { isAuthenticated } = useAuth();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;
      case 'works':
        return <WorksPage />;
      case 'achievements':
        return <AchievementsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'donate':
        return <DonatePage />;
      case 'volunteer':
        return <VolunteerPage />;
      case 'report-issue':
        return <ReportIssuePage />;
      case 'events':
        return <EventsPage onNavigate={setCurrentPage} />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return isAuthenticated ? (
          <AdminDashboard onNavigate={setCurrentPage} />
        ) : (
          <LoginPage onNavigate={setCurrentPage} />
        );
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  const shouldShowFooter = currentPage !== 'admin';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { PlannerProvider } from './context/PlannerContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Sidebar } from './components/common/Sidebar';
import { CommandPalette } from './components/common/CommandPalette';
import { AuthModal } from './components/common/AuthModal';

// 16 Core Pages
import { LandingPage } from './components/pages/LandingPage';
import { Dashboard } from './components/pages/Dashboard';
import { ExploreMountains } from './components/pages/ExploreMountains';
import { MountainDetail } from './components/pages/MountainDetail';
import { MountainPassport } from './components/pages/MountainPassport';
import { HikingPlanner } from './components/pages/HikingPlanner';
import { SmartGearChecklist } from './components/pages/SmartGearChecklist';
import { WeatherInfo } from './components/pages/WeatherInfo';
import { TrailNavigator } from './components/pages/TrailNavigator';
import { EmergencySafety } from './components/pages/EmergencySafety';
import { AIAssistant } from './components/pages/AIAssistant';
import { Community } from './components/pages/Community';
import { SummitMoments } from './components/pages/SummitMoments';
import { Achievements } from './components/pages/Achievements';
import { UserProfile } from './components/pages/UserProfile';
import { Settings } from './components/pages/Settings';

export function App() {
  const [activePage, setActivePage] = useState<string>('landing');
  const [selectedMountainId, setSelectedMountainId] = useState<string>('rinjani');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [authOpen, setAuthOpen] = useState<boolean>(false);

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'landing':
        return (
          <LandingPage
            setActivePage={setActivePage}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            setActivePage={setActivePage}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
      case 'explore':
        return (
          <ExploreMountains
            setActivePage={setActivePage}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
      case 'mountain-detail':
        return (
          <MountainDetail
            mountainId={selectedMountainId}
            setActivePage={setActivePage}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
      case 'passport':
        return <MountainPassport />;
      case 'planner':
        return <HikingPlanner />;
      case 'gear':
        return <SmartGearChecklist />;
      case 'weather':
        return (
          <WeatherInfo
            initialMountainId={selectedMountainId}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
      case 'navigator':
        return <TrailNavigator />;
      case 'emergency':
        return <EmergencySafety />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'community':
        return <Community />;
      case 'moments':
        return <SummitMoments />;
      case 'achievements':
        return <Achievements />;
      case 'profile':
        return <UserProfile />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <LandingPage
            setActivePage={setActivePage}
            setSelectedMountainId={setSelectedMountainId}
          />
        );
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <PlannerProvider>
          <div className="min-h-screen flex flex-col bg-cream dark:bg-summitDark text-summitDark dark:text-cream transition-colors duration-300">
            <Navbar 
              activePage={activePage} 
              setActivePage={setActivePage}
              onOpenSidebar={() => setSidebarOpen(true)}
              onOpenSearch={() => setSearchOpen(true)}
              onOpenAuth={() => setAuthOpen(true)}
            />
            
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              activePage={activePage}
              setActivePage={setActivePage}
            />

            <CommandPalette
              isOpen={searchOpen}
              onClose={() => setSearchOpen(false)}
              setActivePage={setActivePage}
              setSelectedMountainId={setSelectedMountainId}
            />

            <AuthModal
              isOpen={authOpen}
              onClose={() => setAuthOpen(false)}
            />

            <main className="flex-1">
              {renderCurrentPage()}
            </main>
            <Footer setActivePage={setActivePage} />
          </div>
        </PlannerProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

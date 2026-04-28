import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation, Footer } from './components/Layout';
import LandingPage from './components/LandingPage';
import CommunityPage from './components/CommunityPage';
import PublicationsPage from './components/PublicationsPage';
import MissionPage from './components/MissionPage';
import TeamPage from './components/TeamPage';
import EventsPage from './components/EventsPage';
import ProfilePage from './components/ProfilePage';
import ExplorePage from './components/ExplorePage';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#FDFBF7] text-[#020617] relative flex flex-col overflow-x-hidden">
          {/* Arthneeti Brand Backgrounds */}
          <div className="fixed inset-0 bg-[#FDFBF7] -z-20" />
          <div className="ambient-blur top-[-100px] left-[-100px] w-[500px] h-[500px] bg-arthneeti-green/5" />
          <div className="ambient-blur bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-amber-500/5" />

          <Navigation />
          <div className="flex-grow relative z-10">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/mission" element={<MissionPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

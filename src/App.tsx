import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation, Footer } from './components/Layout';
import LandingPage from './components/LandingPage';
import CommunityPage from './components/CommunityPage';
import AboutUsPage from './components/MissionPage'; // Repurposing MissionPage as AboutUsPage
import BoardPage from './components/TeamPage'; // Repurposing TeamPage as BoardPage
import EventsPage from './components/EventsPage';
import ProfilePage from './components/ProfilePage';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-cream text-green-deep relative flex flex-col overflow-x-hidden paper-texture">
          <Navigation />
          <div className="flex-grow relative z-10">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/board" element={<BoardPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export function Navigation() {
  const location = useLocation();
  const { user, profile, loading, signIn, logout, updateProfile, showOnboarding, setShowOnboarding, handleJoinAction } = useAuth();
  const [regForm, setRegForm] = useState({ name: '', institution: '', knowledge: '', role: 'Student' });

  const navLinks = [
    { name: 'Discover', path: '/explore' },
    { name: 'Community', path: '/community' },
    { name: 'Archive', path: '/publications' },
    { name: 'Events', path: '/events' },
    { name: 'The Team', path: '/team' },
    { name: 'Mission', path: '/mission' },
  ];

  const [onboardingStep, setOnboardingStep] = useState(1);
  const topics = ['#NEPSE', '#IPO', '#Budgeting', '#Macroeconomics', '#MonetaryPolicy', '#FinTech'];
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  useEffect(() => {
    if (showOnboarding) {
      setOnboardingStep(1);
    }
  }, [showOnboarding]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (onboardingStep === 1) {
      setOnboardingStep(2);
    } else {
      await updateProfile({ ...regForm, topics: selectedTopics });
      setShowOnboarding(false);
      // Wait for profile update before redirecting or closing
    }
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-[#FDFBF7]/80 backdrop-blur-xl sticky top-4 z-50 border border-[#0F6E56]/10 mx-4 md:mx-12 mt-4 rounded-2xl shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-8 w-full h-16">
        <div className="flex items-center gap-4 lg:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[#020617] hover:text-arthneeti-green transition-colors"
          >
            <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>

        <Link to="/" className="flex items-center gap-1 group">
          <span className="text-2xl font-bold font-newsreader text-[#020617] italic tracking-tight group-hover:text-arthneeti-green transition-colors">Arthneeti</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition-all text-[10px] font-black uppercase tracking-widest ${
                location.pathname === link.path 
                  ? 'text-arthneeti-green' 
                  : 'text-[#020617]/40 hover:text-arthneeti-green'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="text-right hidden sm:block hover:opacity-80 transition-opacity">
                <p className="text-[10px] font-black text-[#020617] uppercase tracking-widest">{profile?.name || user.displayName}</p>
                <p className="text-[9px] text-[#020617]/40 uppercase tracking-widest font-bold">{profile?.institution || 'Member'}</p>
              </Link>
              <button 
                onClick={logout}
                className="px-4 py-2 border border-[#020617]/10 text-[#020617]/40 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-arthneeti-green hover:border-arthneeti-green transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={handleJoinAction}
              className="px-6 py-3 bg-arthneeti-green text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-[#064e3b] transition-all shadow-lg"
            >
              Join
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-[#0F6E56]/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`transition-all text-[10px] font-black uppercase tracking-widest ${
                    location.pathname === link.path 
                      ? 'text-arthneeti-green' 
                      : 'text-[#020617]/40 hover:text-arthneeti-green'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {user && (
                <Link 
                  to="/profile" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex flex-col border-t border-[#020617]/5 pt-6"
                >
                  <p className="text-[10px] font-black text-[#020617] uppercase tracking-widest">My Profile</p>
                  <p className="text-[9px] text-[#020617]/40 uppercase tracking-widest font-bold">{profile?.name || user.displayName}</p>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showOnboarding && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#020617]/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white border border-[#0F6E56]/10 p-8 md:p-12 rounded-[32px] md:rounded-[48px] max-w-xl w-full shadow-2xl relative overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setShowOnboarding(false)}
                className="absolute top-6 right-6 text-[#020617]/20 hover:text-[#020617] transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <div className="absolute top-0 left-0 w-full h-2 bg-arthneeti-green" />
              
              {onboardingStep === 1 ? (
                <>
                  <h3 className="font-newsreader text-4xl text-[#020617] italic mb-2 tracking-tight">Begin Your Journey</h3>
                  <p className="text-sm text-[#020617]/60 mb-10 italic">Join the movement for financial intelligence in Nepal.</p>
                  
                  <form onSubmit={handleRegister} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest ml-1">Full Name</label>
                        <input 
                          required
                          type="text" 
                          value={regForm.name}
                          onChange={e => setRegForm({...regForm, name: e.target.value})}
                          className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest ml-1">Your Role</label>
                        <select 
                          value={regForm.role}
                          onChange={e => setRegForm({...regForm, role: e.target.value})}
                          className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none transition-colors"
                        >
                          <option value="Student">Student</option>
                          <option value="Educator">Educator</option>
                          <option value="Researcher">Researcher</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest ml-1">Institution / School</label>
                      <input 
                        required
                        type="text" 
                        value={regForm.institution}
                        onChange={e => setRegForm({...regForm, institution: e.target.value})}
                        className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none transition-colors"
                        placeholder="Ex: Pokhara University"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest ml-1">Knowledge / Expertise</label>
                      <textarea 
                        required
                        rows={3}
                        value={regForm.knowledge}
                        onChange={e => setRegForm({...regForm, knowledge: e.target.value})}
                        className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none transition-colors resize-none"
                        placeholder="What are you passionate about in economics?"
                      />
                    </div>
                    <div className="flex items-start gap-4 mb-4">
                      <input type="checkbox" required className="mt-1 accent-arthneeti-green" />
                      <p className="text-xs text-[#020617]/60 italic leading-relaxed">
                        I agree to the Arthneeti Community Guidelines and pledge to contribute with integrity and truth (Satya).
                      </p>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-[#020617] text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-arthneeti-green transition-all"
                    >
                      CONTINUE TO ONBOARDING
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <h3 className="font-newsreader text-4xl text-[#020617] italic mb-2 tracking-tight">Follow Your Interests</h3>
                  <p className="text-sm text-[#020617]/60 mb-10 italic">Select at least 3 topics to personalize your feed.</p>
                  
                  <div className="flex flex-wrap gap-3 mb-12">
                    {topics.map(topic => (
                      <button
                        key={topic}
                        onClick={() => {
                          if (selectedTopics.includes(topic)) {
                            setSelectedTopics(selectedTopics.filter(t => t !== topic));
                          } else {
                            setSelectedTopics([...selectedTopics, topic]);
                          }
                        }}
                        className={`px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${
                          selectedTopics.includes(topic) 
                            ? 'bg-arthneeti-green text-white border-arthneeti-green' 
                            : 'bg-[#FDFBF7] border-[#0F6E56]/10 text-[#020617]/40 hover:border-arthneeti-green'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={handleRegister}
                    disabled={selectedTopics.length < 3}
                    className="w-full bg-[#020617] text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-arthneeti-green transition-all disabled:opacity-30"
                  >
                    COMPLETE SIGNUP
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-16 px-6 md:px-24 flex flex-col md:flex-row justify-between items-center mt-40 border-t border-[#020617]/5 bg-white">
      <div className="mb-8 md:mb-0 text-center md:text-left">
        <span className="text-2xl font-bold font-newsreader text-[#020617] italic tracking-tight">Arthneeti</span>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#020617]/30 mt-4 leading-relaxed">
          © 2024 Arthneeti Collective. <br />
          Think Big. Invest Smart. Lead Nepal.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-10">
        {['Terms', 'Privacy', 'Community Guidelines', 'Contact Us'].map((item) => (
          <a key={item} href="#" className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40 hover:text-arthneeti-green transition-all">
            {item}
          </a>
        ))}
      </div>
    </footer>
  );
}

import { motion } from 'motion/react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');

  if (!user) return <div className="min-h-screen flex items-center justify-center">Please log in to view your profile.</div>;

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      {/* Profile Header */}
      <section className="bg-white rounded-[60px] shadow-sm border border-[#0F6E56]/10 overflow-hidden mb-12">
        <div className="h-64 bg-arthneeti-green relative">
          <div className="absolute inset-0 opacity-20 overflow-hidden">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
          </div>
        </div>
        <div className="px-12 pb-12">
          <div className="relative -mt-20 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="w-40 h-40 bg-[#FDFBF7] rounded-full border-8 border-white flex items-center justify-center shadow-xl">
                <span className="font-newsreader text-4xl text-arthneeti-green italic font-bold">
                  {(profile?.name || user.displayName || 'A').charAt(0)}
                </span>
              </div>
              <div className="pb-4">
                <h1 className="font-newsreader text-5xl text-[#020617] italic mb-2 tracking-tight">
                  {profile?.name || user.displayName}
                </h1>
                <div className="flex items-center gap-4">
                   <p className="text-sm font-bold text-amber-600 uppercase tracking-widest">
                    {profile?.role || 'Contributor'} • {profile?.institution || 'Arthneeti Member'}
                  </p>
                  <span className="w-1.5 h-1.5 bg-[#020617]/10 rounded-full" />
                  <p className="text-sm text-[#020617]/40 uppercase tracking-widest font-bold">
                    Joined May 2024
                  </p>
                </div>
                {profile?.topics && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {profile.topics.map(topic => (
                      <span key={topic} className="px-3 py-1 bg-arthneeti-green/5 text-arthneeti-green rounded-lg text-[9px] font-black uppercase tracking-widest border border-arthneeti-green/10">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-4 mb-4">
               <button className="px-8 py-4 border-2 border-arthneeti-green text-arthneeti-green rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-arthneeti-green hover:text-white transition-all">
                FOLLOW
              </button>
              <button className="p-4 border-2 border-[#020617]/10 rounded-2xl text-[#020617]/40 hover:text-arthneeti-green hover:border-arthneeti-green transition-all">
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
            </div>
          </div>

          <p className="text-lg text-[#020617]/60 leading-relaxed max-w-3xl italic mb-12">
            {profile?.knowledge || "A financial literacy advocate and Arthneeti community member exploring the foundations of Nepal's economic future."}
          </p>

          <div className="flex gap-12 border-t border-[#020617]/5 pt-12">
            {[
              { label: 'Contributions', value: '12' },
              { label: 'Followers', value: '428' },
              { label: 'Likes', value: '1.2k' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-2xl font-newsreader italic text-[#020617] mb-1">{stat.value}</p>
                <p className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-12 border-b border-[#020617]/10 mb-12">
        {[
          { id: 'posts', label: 'Analysis Posts' },
          { id: 'papers', label: 'Research Papers' },
          { id: 'bookmarks', label: 'Bookmarks', private: true },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-[10px] font-black uppercase tracking-[0.2em] pb-6 relative transition-all ${activeTab === tab.id ? 'text-arthneeti-green' : 'text-[#020617]/30 hover:text-[#020617]'}`}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              {tab.private && <span className="material-symbols-outlined text-xs">lock</span>}
            </span>
            {activeTab === tab.id && <motion.div layoutId="profileTab" className="absolute bottom-[-1px] left-0 w-full h-1 bg-arthneeti-green" />}
          </button>
        ))}
      </div>

      {/* Content Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 opacity-40 grayscale pointer-events-none">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-[40px] border border-[#020617]/5 p-10 h-64 flex items-center justify-center">
            <span className="font-newsreader text-2xl italic">Coming Soon...</span>
          </div>
        ))}
      </div>
    </motion.main>
  );
}

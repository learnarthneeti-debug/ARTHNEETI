import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const hashtags = ['#NEPSE', '#IPO', '#Inflation', '#Budget2024', '#MonetaryPolicy', '#FinTechNepal', '#ValueInvesting'];

const trendingPosts = [
  { id: 1, title: 'Why the 2000 level is a critical psychological barrier for NEPSE', author: 'Akshat Karki', likes: 142 },
  { id: 2, title: 'Understanding the impact of digital wallets on village economies', author: 'Ujjwal Dhungana', likes: 98 },
  { id: 3, title: 'A basic guide to reading balance sheets for Nepali startups', author: 'Manash Koirala', likes: 85 }
];

export default function ExplorePage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      <header className="mb-24">
        <h1 className="font-newsreader text-6xl text-[#020617] italic mb-8 tracking-tight">Discover</h1>
        <div className="relative max-w-2xl">
          <span className="absolute left-6 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#020617]/40">search</span>
          <input 
            type="text" 
            placeholder="Search analysis, research, and contributors..."
            className="w-full bg-white border border-[#0F6E56]/10 rounded-[32px] px-16 py-6 text-lg focus:border-arthneeti-green outline-none shadow-sm transition-all"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-24">
          <section>
             <div className="flex justify-between items-end mb-12">
              <h2 className="font-newsreader text-4xl text-[#020617] italic tracking-tight">Featured Research</h2>
              <button className="text-[10px] font-bold text-arthneeti-green uppercase tracking-widest border-b border-arthneeti-green/20 pb-1">VIEW ALL ARCHIVES</button>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {[1, 2].map(i => (
                <div key={i} className="bg-white p-12 rounded-[48px] border border-[#0F6E56]/5 shadow-sm hover:shadow-xl transition-all duration-500 group">
                  <div className="flex gap-4 mb-8">
                    <span className="bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Policy Brief</span>
                    <span className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest pt-1">12 min read</span>
                  </div>
                  <h3 className="font-newsreader text-4xl text-[#020617] italic mb-6 group-hover:text-arthneeti-green transition-colors leading-tight">
                    The Socio-Economic Impact of Hydropower Development in Gorkha District
                  </h3>
                  <p className="text-lg text-[#020617]/60 leading-relaxed italic mb-10">
                    "An in-depth analysis of how regional infrastructure projects are reshaping local commerce and household debt patterns in Western Nepal..."
                  </p>
                  <div className="flex items-center justify-between border-t border-[#020617]/5 pt-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-arthneeti-green rounded-full" />
                      <span className="text-sm font-bold text-[#020617] tracking-tight">Pranjal Khatiwada</span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#020617]/40 hover:text-arthneeti-green transition-colors">
                      <span className="material-symbols-outlined text-sm">download</span>
                      Download PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-newsreader text-4xl text-[#020617] italic tracking-tight mb-12">Trending Topics</h2>
            <div className="flex flex-wrap gap-4">
              {hashtags.map(tag => (
                <button key={tag} className="px-8 py-4 bg-white border border-[#0F6E56]/10 rounded-2xl text-xs font-bold text-[#020617]/60 hover:bg-arthneeti-green hover:text-white hover:border-arthneeti-green transition-all shadow-sm">
                  {tag}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-16">
          <section className="bg-white p-12 rounded-[48px] border border-[#0F6E56]/10 shadow-sm overflow-hidden relative group cursor-pointer">
            <Link to="/community" className="block">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-arthneeti-green" />
              <span className="text-[10px] font-black text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">LIVE DISCOURSE</span>
              <h3 className="font-newsreader text-3xl text-[#020617] italic mb-6 tracking-tight group-hover:text-arthneeti-green transition-colors">Arthneeti Community</h3>
              <p className="text-sm text-[#020617]/60 leading-relaxed italic mb-8">
                Join 1,200+ members discussing the latest in Nepalese financial markets and policy.
              </p>
              <div className="flex items-center gap-2 text-arthneeti-green text-[10px] font-black uppercase tracking-[0.2em]">
                GO TO FEED
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </Link>
          </section>

          <section className="bg-arthneeti-green text-white p-12 rounded-[48px] shadow-2xl">
            <h3 className="font-newsreader text-3xl italic mb-8">Trending this Week</h3>
            <div className="space-y-8">
              {trendingPosts.map((post, i) => (
                <div key={post.id} className="group cursor-pointer">
                  <span className="text-[10px] font-bold text-white/40 block mb-2 uppercase tracking-widest">0{i+1}</span>
                  <h4 className="text-lg font-medium leading-snug group-hover:text-amber-400 transition-colors mb-2">{post.title}</h4>
                  <div className="flex justify-between items-center text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    <span>{post.author}</span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[10px]">favorite</span>
                      {post.likes}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-12 rounded-[48px] border border-[#0F6E56]/10 shadow-sm">
            <h3 className="font-newsreader text-2xl italic mb-8 text-[#020617]">Top Contributors</h3>
            <div className="space-y-8">
              {['Akshat K.', 'Manash K.', 'Ujjwal D.', 'Pranjal K.'].map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#FDFBF7] border border-[#0F6E56]/20 rounded-full flex items-center justify-center font-bold text-xs">
                      {name.split(' ')[0][0]}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-[#020617]">{name}</h5>
                      <p className="text-[9px] text-[#020617]/40 uppercase font-bold tracking-widest">Researcher</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-arthneeti-green uppercase tracking-widest">#{i+1}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.main>
  );
}

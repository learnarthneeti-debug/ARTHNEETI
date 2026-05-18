import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';

const hashtags = ['#NEPSE', '#IPO', '#Inflation', '#Budget2024', '#MonetaryPolicy', '#FinTechNepal', '#ValueInvesting'];

const trendingPosts = [
  { id: 1, title: 'Why the 2000 level is a critical psychological barrier for NEPSE', author: 'Akshat Karki', likes: 142 },
  { id: 2, title: 'Understanding the impact of digital wallets on village economies', author: 'Ujjwal Dhungana', likes: 98 },
  { id: 3, title: 'A basic guide to reading balance sheets for Nepali startups', author: 'Manash Koirala', likes: 85 }
];

interface Post {
  id: string;
  title: string;
  author: string;
  abstract?: string;
  content: string;
  type: string;
  category: string;
  pdfUrl?: string;
}

export default function ExplorePage() {
  const [researchPosts, setResearchPosts] = useState<Post[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'), 
      where('type', '==', 'research'),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setResearchPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post)));
    });
    return () => unsubscribe();
  }, []);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      <header className="mb-24">
        <h1 className="font-display text-6xl text-green-deep italic mb-8 tracking-tight">Discover</h1>
        <div className="relative max-w-2xl">
          <span className="absolute left-6 top-1/2 -translate-y-1/2 material-symbols-outlined text-green-deep/40">search</span>
          <input 
            type="text" 
            placeholder="Search analysis, research, and contributors..."
            className="w-full bg-white border border-green-deep/10 rounded-[32px] px-16 py-6 text-lg focus:border-crimson outline-none shadow-sm transition-all text-green-deep placeholder:text-green-deep/30"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-24">
          <section>
             <div className="flex justify-between items-end mb-12">
              <h2 className="font-display text-4xl text-green-deep italic tracking-tight">Featured Research</h2>
              <Link to="/community" className="text-[10px] font-bold text-crimson uppercase tracking-widest border-b border-crimson/20 pb-1 hover:text-royal hover:border-royal transition-all">VIEW ALL IN COMMUNITY</Link>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {researchPosts.map(post => (
                <div key={post.id} className="bg-white p-12 rounded-[48px] border border-green-deep/5 shadow-sm hover:shadow-xl transition-all duration-500 group">
                  <div className="flex gap-4 mb-8">
                    <span className="bg-crimson/10 text-crimson px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                    <span className="text-[10px] font-bold text-green-deep/40 uppercase tracking-widest pt-1">Research Paper</span>
                  </div>
                  <h3 className="font-display text-4xl text-green-deep italic mb-6 group-hover:text-crimson transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-lg text-green-deep/60 leading-relaxed italic mb-10">
                    {post.abstract || post.content.substring(0, 150) + '...'}
                  </p>
                  <div className="flex items-center justify-between border-t border-green-deep/5 pt-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-royal rounded-full flex items-center justify-center text-white font-bold text-xs">{post.author[0]}</div>
                      <span className="text-sm font-bold text-green-deep tracking-tight">{post.author}</span>
                    </div>
                    {post.pdfUrl && (
                      <a 
                        href={post.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green-deep/40 hover:text-crimson transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">download</span>
                        Download PDF
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {researchPosts.length === 0 && (
                <p className="text-center py-12 text-green-deep/30 italic">No research available yet.</p>
              )}
            </div>
          </section>

          <section>
            <h2 className="font-display text-4xl text-green-deep italic tracking-tight mb-12">Trending Topics</h2>
            <div className="flex flex-wrap gap-4">
              {hashtags.map(tag => (
                <button key={tag} className="px-8 py-4 bg-white border border-green-deep/10 rounded-2xl text-xs font-bold text-green-deep/60 hover:bg-crimson hover:text-white hover:border-crimson transition-all shadow-sm">
                  {tag}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-16">
          <section className="bg-white p-12 rounded-[48px] border border-green-deep/10 shadow-sm overflow-hidden relative group cursor-pointer">
            <Link to="/community" className="block">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-crimson" />
              <span className="text-[10px] font-black text-crimson mb-4 block uppercase tracking-[0.4em]">LIVE DISCOURSE</span>
              <h3 className="font-display text-3xl text-green-deep italic mb-6 tracking-tight group-hover:text-crimson transition-colors">Arthneeti Community</h3>
              <p className="text-sm text-green-deep/60 leading-relaxed italic mb-8">
                Join 1,200+ members discussing the latest in Nepalese financial markets and policy.
              </p>
              <div className="flex items-center gap-2 text-crimson text-[10px] font-black uppercase tracking-[0.2em]">
                GO TO FEED
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </Link>
          </section>

          <section className="bg-green-deep text-white p-12 rounded-[48px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(220,20,60,0.1),_transparent)]" />
            <h3 className="font-display text-3xl italic mb-8 relative z-10">Trending this Week</h3>
            <div className="space-y-8 relative z-10">
              {trendingPosts.map((post, i) => (
                <div key={post.id} className="group cursor-pointer">
                  <span className="text-[10px] font-bold text-white/40 block mb-2 uppercase tracking-widest">0{i+1}</span>
                  <h4 className="text-lg font-medium leading-snug group-hover:text-crimson transition-colors mb-2">{post.title}</h4>
                  <div className="flex justify-between items-center text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    <span>{post.author}</span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[10px] text-crimson">favorite</span>
                      {post.likes}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-12 rounded-[48px] border border-green-deep/10 shadow-sm">
            <h3 className="font-display text-2xl italic mb-8 text-green-deep">Top Contributors</h3>
            <div className="space-y-8">
              {['Akshat K.', 'Manash K.', 'Ujjwal D.', 'Pranjal K.'].map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream border border-green-deep/20 rounded-full flex items-center justify-center font-bold text-xs text-royal">
                      {name.split(' ')[0][0]}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-green-deep">{name}</h5>
                      <p className="text-[9px] text-green-deep/40 uppercase font-bold tracking-widest">Researcher</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-royal uppercase tracking-widest">#{i+1}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </motion.main>
  );
}

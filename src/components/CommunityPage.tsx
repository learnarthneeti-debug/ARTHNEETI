import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, doc, updateDoc, increment, where, getDocs } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

function CommentSection({ postId }: { postId: string }) {
  const { user, profile } = useAuth();
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const qComments = query(
      collection(db, 'comments'),
      where('targetId', '==', postId),
      orderBy('createdAt', 'asc')
    );
    const unsubscribe = onSnapshot(qComments, (snapshot) => {
      setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      console.error("Comments subscription error:", error);
    });
    return () => unsubscribe();
  }, [postId]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;

    try {
      await addDoc(collection(db, 'comments'), {
        targetId: postId,
        authorId: user.uid,
        authorName: profile?.name || user.displayName || 'Anonymous',
        content: newComment,
        createdAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'posts', postId), {
        comments: increment(1)
      });
      setNewComment('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mt-8 pt-8 border-t border-[#020617]/5">
      <div className="space-y-6 mb-8">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-arthneeti-green/5 text-arthneeti-green border border-arthneeti-green/10 flex items-center justify-center text-[10px] font-black">
              {comment.authorName?.[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black text-[#020617]/80">{comment.authorName}</span>
                <span className="text-[8px] text-[#020617]/30 uppercase font-bold tracking-widest">
                  {comment.createdAt?.toDate ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(comment.createdAt.toDate()) : '...'}
                </span>
              </div>
              <p className="text-sm text-[#020617]/70 leading-relaxed italic">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
      
      {user && (
        <form onSubmit={handleAddComment} className="relative">
          <input 
            type="text"
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 pr-12 text-sm text-[#020617] outline-none focus:border-arthneeti-green transition-all"
          />
          <button 
            type="submit"
            disabled={!newComment.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-arthneeti-green hover:scale-110 transition-transform disabled:opacity-20"
          >
            <span className="material-symbols-outlined text-xl">send</span>
          </button>
        </form>
      )}
    </div>
  );
}

export default function CommunityPage() {
  const { user, profile } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('all');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [createMode, setCreateMode] = useState<'knowledge' | 'research'>('knowledge');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  
  const [newPost, setNewPost] = useState({ 
    title: '', 
    content: '', 
    abstract: '',
    category: '#NEPSE',
    imageUrl: '',
    fileUrl: '',
  });

  useEffect(() => {
    // Initial Seed of Posts
    const seedPosts = async () => {
      const postsRef = collection(db, 'posts');
      const q = query(postsRef, where('authorId', '==', 'seed_user'));
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        const seedData = [
          {
            authorId: 'seed_user',
            authorName: 'Akshat',
            institution: 'Financial Analyst',
            type: 'knowledge',
            content: 'The dynamics of Financial Markets in Nepal are evolving rapidly. With increasing liquidity concerns and regulatory shifts, understanding the interplay between bank interest rates and market volatility is crucial for every retail investor.',
            category: '#FinancialMarkets',
            likes: 24,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1611974714658-75d4f1ad33da?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          },
          {
            authorId: 'seed_user',
            authorName: 'Pranjal',
            institution: 'Economic Researcher',
            type: 'knowledge',
            content: 'Nepal\'s Monetary Policy for the current fiscal year faces a challenging balancing act. While the NRB aims to curb inflation through tightened credit, the need for stimulating production-oriented sectors remains high to sustain growth.',
            category: '#MonetaryPolicy',
            likes: 18,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cd06f69d?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          },
          {
            authorId: 'seed_user',
            authorName: 'Ujjwal',
            institution: 'Market Strategist',
            type: 'knowledge',
            content: 'NEPSE has seen significant resistance at the current levels. As we look at the historical data, the accumulation phase seems to be nearing its end. Investors should keep a close eye on the volume trends before making aggressive entries.',
            category: '#NEPSE',
            likes: 31,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          },
          {
            authorId: 'seed_user',
            authorName: 'Manash',
            institution: 'Macro Economist',
            type: 'knowledge',
            content: 'Inflation remains a sticky point in the Nepalese economy. The rising costs of imports coupled with domestic supply chain bottlenecks are putting pressure on the average consumer\'s purchasing power. Strategic fiscal intervention is needed.',
            category: '#Inflation',
            likes: 15,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          },
          {
            authorId: 'seed_user',
            authorName: 'Aman',
            institution: 'Portfolio Manager',
            type: 'knowledge',
            content: 'Fundamental Analysis is often overlooked in a bull run, but it\'s what saves you during a crash. Look for companies with strong cash flows, low debt-to-equity ratios, and consistent dividend histories in the Nepalese market.',
            category: '#FundamentalAnalysis',
            likes: 22,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          },
          {
            authorId: 'seed_user',
            authorName: 'Biraj',
            institution: 'Technical Analyst',
            type: 'knowledge',
            content: 'Technical Analysis suggests a potential breakout in the banking sub-index. The RSI is showing positive divergence on the weekly charts, and the MACD is on the verge of a bullish crossover. Timing is everything.',
            category: '#TechnicalAnalysis',
            likes: 27,
            comments: 0,
            imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=2000',
            createdAt: serverTimestamp()
          }
        ];

        seedData.forEach(async (data) => {
          await addDoc(collection(db, 'posts'), data);
        });
      }
    };

    seedPosts();

    const qPosts = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(qPosts, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      console.error("Posts subscription error:", error);
    });
    return () => unsubscribe();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const postData: any = {
        authorId: user.uid,
        authorName: profile?.name || user.displayName || 'Contributor',
        institution: profile?.institution || 'Arthneeti Member',
        type: createMode,
        likes: 0,
        comments: 0,
        createdAt: serverTimestamp(),
      };

      if (createMode === 'knowledge') {
        postData.content = newPost.content;
        postData.category = newPost.category;
        postData.imageUrl = newPost.imageUrl;
      } else {
        postData.title = newPost.title;
        postData.abstract = newPost.abstract;
        postData.content = newPost.content; // Body for research
        postData.tags = newPost.category.split(',').map(t => t.trim());
        postData.fileUrl = newPost.fileUrl;
      }

      await addDoc(collection(db, 'posts'), postData);
      setShowCreatePost(false);
      setNewPost({ title: '', content: '', abstract: '', category: '#NEPSE', imageUrl: '', fileUrl: '' });
    } catch (error) {
      console.error(error);
    }
  };

  const handleLike = async (postId: string) => {
    if (!user) return;
    try {
      // Optimistic update
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p));
      await updateDoc(doc(db, 'posts', postId), { likes: increment(1) });
    } catch (error) {
      console.error(error);
    }
  };

  const filteredPosts = posts.filter(p => {
    if (activeTab === 'all') return true;
    if (activeTab === 'knowledge') return p.type === 'knowledge';
    if (activeTab === 'research') return p.type === 'research';
    return true;
  });

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-12"
    >
      <header className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <span className="text-[10px] font-black text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">COMMUNITY DISCOURSE</span>
          <h1 className="font-newsreader text-6xl text-[#020617] italic tracking-tight">Community Feed</h1>
        </div>
        {user && (
          <button 
            onClick={() => setShowCreatePost(true)}
            className="px-8 py-5 bg-arthneeti-green text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-[#064e3b] transition-all shadow-xl flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-sm">edit</span>
            NEW CONTRIBUTION
          </button>
        )}
      </header>

      {/* Tabs */}
      <div className="flex gap-12 border-b border-[#020617]/10 mb-12">
        {[
          { id: 'all', label: 'All Feed' },
          { id: 'knowledge', label: 'Knowledge' },
          { id: 'research', label: 'Research Papers' },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-[10px] font-black uppercase tracking-[0.2em] pb-6 relative transition-all ${activeTab === tab.id ? 'text-arthneeti-green' : 'text-[#020617]/30 hover:text-[#020617]'}`}
          >
            {tab.label}
            {activeTab === tab.id && <motion.div layoutId="feedTab" className="absolute bottom-[-1px] left-0 w-full h-1 bg-arthneeti-green" />}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white rounded-[44px] border border-[#0F6E56]/10 p-10 hover:shadow-2xl transition-all duration-500 group ${post.type === 'research' ? 'border shadow-sm' : ''}`}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-full flex items-center justify-center font-bold text-arthneeti-green shadow-inner">
                      {post.authorName?.[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#020617]">{post.authorName}</h4>
                      <p className="text-[10px] text-[#020617]/40 uppercase font-black tracking-widest">{post.institution}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${post.type === 'research' ? 'bg-amber-100 text-amber-800' : 'bg-arthneeti-green/10 text-arthneeti-green'}`}>
                      {post.type}
                    </span>
                    <span className="text-[9px] text-[#020617]/40 font-bold uppercase tracking-widest">
                      {post.createdAt?.toDate ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' }).format(post.createdAt.toDate()) : 'Recent'}
                    </span>
                  </div>
                </div>

                {post.type === 'knowledge' ? (
                  <>
                    <p className="text-lg text-[#020617] leading-relaxed mb-8 whitespace-pre-wrap italic">
                      {post.content}
                    </p>
                    <div className="text-arthneeti-green font-bold text-sm mb-8">{post.category}</div>
                    {post.imageUrl && (
                      <div className="rounded-[32px] overflow-hidden mb-8 border border-[#0F6E56]/10 max-h-[500px] shadow-sm">
                        <img src={post.imageUrl} alt="Context" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h3 className="font-newsreader text-4xl text-[#020617] italic mb-4 leading-tight group-hover:text-arthneeti-green transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-base text-[#020617]/60 leading-relaxed italic mb-8 line-clamp-3">
                      "{post.abstract}"
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {(post.tags || []).map((tag: string) => (
                        <span key={tag} className="text-[10px] font-bold text-[#020617]/40">#{tag}</span>
                      ))}
                    </div>
                    <div className="flex gap-4 mb-8">
                       <button className="flex-1 bg-[#FDFBF7] border border-[#0F6E56]/20 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-arthneeti-green hover:text-white transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-sm">menu_book</span>
                        READ FULL PAPER
                      </button>
                      <button className="px-6 border border-[#0F6E56]/20 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-amber-600 transition-all">
                        CITE
                      </button>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between border-t border-[#020617]/5 pt-8">
                  <div className="flex items-center gap-8">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 text-[#020617]/40 hover:text-arthneeti-green transition-all group/btn"
                    >
                      <span className="material-symbols-outlined text-xl group-hover/btn:scale-125 transition-transform">favorite</span>
                      <span className="text-[10px] font-black">{post.likes || 0}</span>
                    </button>
                    <button 
                      onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                      className={`flex items-center gap-2 transition-all ${expandedPost === post.id ? 'text-arthneeti-green' : 'text-[#020617]/40 hover:text-arthneeti-green'}`}
                    >
                      <span className="material-symbols-outlined text-xl">chat_bubble</span>
                      <span className="text-[10px] font-black">{post.comments || 0}</span>
                    </button>
                    <button className="flex items-center gap-2 text-[#020617]/40 hover:text-arthneeti-green transition-all">
                      <span className="material-symbols-outlined text-xl">ios_share</span>
                    </button>
                  </div>
                  <button className="text-[#020617]/20 hover:text-amber-500 transition-all">
                    <span className="material-symbols-outlined text-xl">bookmark</span>
                  </button>
                </div>

                <AnimatePresence>
                  {expandedPost === post.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <CommentSection postId={post.id} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-12">
          <section className="bg-arthneeti-green text-white p-12 rounded-[52px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
            <h3 className="font-newsreader text-2xl italic mb-8">Trending Topics</h3>
            <div className="space-y-6">
              {['#NEPSE', '#IPO', '#Budget2024', '#MonetaryPolicy', '#Inflation'].map((tag, i) => (
                <div key={tag} className="flex justify-between items-center group cursor-pointer">
                  <span className="text-sm font-bold tracking-tight group-hover:text-amber-400 transition-colors">{tag}</span>
                  <span className="text-[10px] font-black text-white/30">{124 - (i*15)} posts</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-arthneeti-green transition-all">
              EXPLORE ALL
            </button>
          </section>

          <section className="bg-white p-10 rounded-[48px] border border-[#0F6E56]/10 shadow-sm">
            <h3 className="font-newsreader text-2xl italic mb-8 text-[#020617]">Top Contributors</h3>
            <div className="space-y-8">
              {['Akshat', 'Pranjal', 'Ujjwal', 'Manash', 'Aman', 'Biraj'].map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FDFBF7] border border-[#0F6E56]/20 flex items-center justify-center text-[10px] font-black shadow-sm text-arthneeti-green">
                      {i+1}
                    </div>
                    <span className="text-sm font-black text-[#020617]/80">{name}</span>
                  </div>
                  <span className="material-symbols-outlined text-amber-500 text-sm">verified</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreatePost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#020617]/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white border border-[#0F6E56]/10 p-12 rounded-[52px] max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-newsreader text-4xl text-[#020617] italic">New Contribution</h3>
                <button onClick={() => setShowCreatePost(false)} className="material-symbols-outlined text-[#020617]/20 hover:text-[#020617]">close</button>
              </div>

               <div className="flex bg-[#FDFBF7] p-1.5 rounded-2xl mb-10 border border-[#0F6E56]/10">
                  <button 
                    onClick={() => setCreateMode('knowledge')}
                    className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${createMode === 'knowledge' ? 'bg-white text-arthneeti-green shadow-xl border border-[#0F6E56]/5' : 'text-[#020617]/30'}`}
                  >
                    KNOWLEDGE POST
                  </button>
                  <button 
                    onClick={() => setCreateMode('research')}
                    className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${createMode === 'research' ? 'bg-white text-arthneeti-green shadow-xl border border-[#0F6E56]/5' : 'text-[#020617]/30'}`}
                  >
                    RESEARCH PAPER
                  </button>
                </div>

                <form onSubmit={handleCreatePost} className="space-y-6">
                  {createMode === 'research' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">TITLE</label>
                        <input 
                          required
                          value={newPost.title}
                          onChange={e => setNewPost({...newPost, title: e.target.value})}
                          className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">ABSTRACT</label>
                        <textarea 
                          required
                          rows={2}
                          value={newPost.abstract}
                          onChange={e => setNewPost({...newPost, abstract: e.target.value})}
                          className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none resize-none"
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">{createMode === 'knowledge' ? 'CONTENT' : 'FULL CONTENT'}</label>
                    <textarea 
                      required
                      rows={createMode === 'knowledge' ? 4 : 6}
                      value={newPost.content}
                      onChange={e => setNewPost({...newPost, content: e.target.value})}
                      className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">{createMode === 'knowledge' ? 'CATEGORY / HASHTAG' : 'TAGS (COMMA SEP)'}</label>
                      <input 
                        required
                        value={newPost.category}
                        onChange={e => setNewPost({...newPost, category: e.target.value})}
                        className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#020617]/40 uppercase tracking-widest">{createMode === 'knowledge' ? 'IMAGE URL' : 'PDF / DOCUMENT URL'}</label>
                      <input 
                        value={createMode === 'knowledge' ? newPost.imageUrl : newPost.fileUrl}
                        onChange={e => setNewPost({...newPost, [createMode === 'knowledge' ? 'imageUrl' : 'fileUrl']: e.target.value})}
                        className="w-full bg-[#FDFBF7] border border-[#0F6E56]/10 rounded-2xl p-5 text-[#020617] focus:border-arthneeti-green outline-none"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-arthneeti-green text-white py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:opacity-90 transition-all shadow-2xl"
                  >
                    POST TO COMMUNITY
                  </button>
                </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}


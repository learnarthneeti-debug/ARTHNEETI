import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

interface Topic {
  id: string;
  title: string;
  author: string;
  category: string;
  likes: number;
}

export default function LandingPage() {
  const [latestTopics, setLatestTopics] = useState<Topic[]>([]);
  const [topicCount, setTopicCount] = useState(100);

  useEffect(() => {
    // 1. Get latest 6 topics for the cards
    const qLatest = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(6));
    const unsubscribeLatest = onSnapshot(qLatest, (snapshot) => {
      const topics = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Topic[];
      setLatestTopics(topics);
    });

    // 2. Live Feature: Listen for total post count to increase the "Active Topics" stat
    const qAll = query(collection(db, 'posts'));
    const unsubscribeCount = onSnapshot(qAll, (snapshot) => {
      // We start at a base of 94 because we have 6 seeded posts initially, 
      // making it 100 total. Every new post will increment this further.
      setTopicCount(94 + snapshot.size);
    });

    return () => {
      unsubscribeLatest();
      unsubscribeCount();
    };
  }, []);

  const pillars = [
    {
      num: '01',
      title: 'Financial Literacy',
      desc: 'Saving, budgeting, banking, and the NRB ecosystem'
    },
    {
      num: '02',
      title: 'Stock Market',
      desc: 'NEPSE, IPOs, charts, valuation, and simulated investing'
    },
    {
      num: '03',
      title: 'Economic Research',
      desc: 'GDP, policy impact, global economics, and Nepal\'s growth story'
    }
  ];

  const stats = [
    { label: 'Active Topics', value: `${topicCount}+` },
    { label: 'Board Members', value: '4' },
    { label: 'Core Pillars', value: '3' }
  ];

  const socialIcons = [
    { name: 'Women & Girls', icon: 'woman' },
    { name: 'Children\'s Welfare', icon: 'child_care' },
    { name: 'Disability Inclusion', icon: 'accessible' },
    { name: 'Underprivileged Communities', icon: 'groups' }
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col"
    >
      {/* Hero Section */}
      <section className="bg-green-deep relative overflow-hidden pt-32 pb-48 px-6 min-h-[85vh] flex flex-col justify-center items-center text-center">
        {/* Geometric Grid Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Nepal Flag Floating Accents */}
        <div className="absolute top-20 right-[10%] w-64 h-64 bg-crimson/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-[10%] w-64 h-64 bg-royal/10 rounded-full blur-3xl" />

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl"
        >
          <h1 className="text-5xl md:text-8xl text-white mb-8 leading-tight tracking-tight font-display italic">
            Think Big. <br />
            Invest Smart. <br />
            Lead Nepal.
          </h1>
          <p className="text-xl md:text-2xl text-gold-light/80 mb-12 max-w-2xl mx-auto font-sans font-medium">
            Nepal's student-led movement for financial intelligence — bringing real economic education into schools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/profile" 
              className="bg-crimson text-white px-12 py-5 rounded text-xs font-black uppercase tracking-widest hover:bg-white hover:text-crimson transition-all shadow-2xl"
            >
              Join Arthneeti
            </Link>
            <Link 
              to="/community" 
              className="border-2 border-royal bg-royal/10 backdrop-blur-sm text-white px-12 py-5 rounded text-xs font-black uppercase tracking-widest hover:bg-royal transition-all"
            >
              Explore Community
            </Link>
          </div>
        </motion.div>

        {/* Animated Ticker */}
        <div className="absolute bottom-0 left-0 w-full bg-green-deep py-4 overflow-hidden border-t border-white/5">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-gold text-[10px] font-black uppercase tracking-[0.4em] mx-10">
                NEPSE • Financial Literacy • Stock Markets • Economic Research • Youth Leadership • Nepal's Future •
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-20 px-6 border-b border-green-deep/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-10 border-b md:border-b-0 md:border-r last:border-b-0 last:border-r-0 border-green-deep/5"
              >
                <p className="text-5xl font-display text-green-deep italic mb-2">{stat.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-green-deep/40">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-32 px-6 bg-cream relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[10px] font-black text-crimson mb-4 block uppercase tracking-[0.4em]">OUR FOUNDATION</span>
              <h2 className="text-5xl md:text-7xl text-green-deep leading-tight italic">Our Three Pillars</h2>
            </div>
            <p className="text-green-deep/60 max-w-sm italic font-sans">
              A comprehensive approach to financial intelligence designed for the unique landscape of Nepal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div 
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-2xl border border-green-deep/10 shadow-sm group hover:border-royal/30 transition-all"
              >
                <span className="text-4xl font-display text-royal/20 mb-8 block group-hover:text-royal transition-colors">{pillar.num}</span>
                <h3 className="text-3xl text-green-deep mb-6 group-hover:text-royal transition-colors">{pillar.title}</h3>
                <p className="text-green-deep/60 text-sm leading-relaxed font-sans">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Discussion Topics Section */}
      <section className="py-24 px-6 bg-white border-y border-green-deep/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className="text-center md:text-left">
              <span className="text-[10px] font-black text-crimson mb-2 block uppercase tracking-[0.4em]">LIVE COMMUNITY</span>
              <h2 className="text-4xl md:text-6xl text-green-deep italic">Discussion Topics</h2>
            </div>
            <Link 
              to="/community" 
              className="text-[10px] font-black text-royal uppercase tracking-widest border-2 border-royal/10 px-8 py-4 rounded-xl hover:bg-royal hover:text-white transition-all"
            >
              JOIN THE DISCOURSE
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestTopics.map((topic, i) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-cream/30 border border-green-deep/5 hover:border-crimson/20 hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="px-4 py-1.5 bg-royal/10 text-royal text-[8px] font-black uppercase tracking-widest rounded-full">
                    {topic.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-crimson">
                    <span className="material-symbols-outlined text-sm">favorite</span>
                    <span className="text-[10px] font-bold">{topic.likes}</span>
                  </div>
                </div>
                <Link to="/community" className="block">
                  <h3 className="text-xl text-green-deep font-display italic mb-4 leading-snug group-hover:text-crimson transition-colors line-clamp-2">
                    {topic.title || (topic as any).content?.replace(/<[^>]*>?/gm, '').substring(0, 60) + '...'}
                  </h3>
                </Link>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-green-deep/5">
                  <div className="w-8 h-8 rounded-full bg-crimson/5 border border-crimson/10 flex items-center justify-center text-[10px] font-bold text-crimson">
                    {topic.author[0]}
                  </div>
                  <span className="text-[10px] font-bold text-green-deep/40 uppercase tracking-widest">{topic.author}</span>
                </div>
              </motion.div>
            ))}

            {latestTopics.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-green-deep/10 rounded-3xl">
                <p className="text-green-deep/30 italic">Pulling latest insights from the archive...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Social Mission Section */}
      <section className="bg-green-deep py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 border-l-8 border-crimson pl-12"
          >
            <h2 className="text-4xl md:text-6xl text-white leading-tight italic mb-8">
              "We don't just teach finance — we use it to build a more equitable Nepal."
            </h2>
          </motion.div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-12">
            {socialIcons.map((item, i) => (
              <motion.div 
                key={item.name} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center text-crimson mb-6 border border-white/10 group hover:bg-crimson group-hover:text-white transition-all duration-500">
                  <span className="material-symbols-outlined text-4xl">{item.icon}</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
    </motion.main>
  );
}

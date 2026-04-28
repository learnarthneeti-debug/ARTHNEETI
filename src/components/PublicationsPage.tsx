import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

interface ArchiveItem {
  id: string;
  title: string;
  author: string;
  category: string;
  date: string;
  abstract: string;
  image: string;
}

interface RigorContent {
  id: string;
  text: string;
  order: number;
}

export default function PublicationsPage() {
  const { user } = useAuth();
  const [archive, setArchive] = useState<ArchiveItem[]>([]);
  const [rigorContent, setRigorContent] = useState<RigorContent[]>([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showRigorModal, setShowRigorModal] = useState(false);
  
  const [manuscript, setManuscript] = useState({
    name: '',
    institution: '',
    email: '',
    content: '',
    pdfUrl: ''
  });

  const [newRigorText, setNewRigorText] = useState('');

  useEffect(() => {
    const qArchive = query(collection(db, 'publications'), orderBy('createdAt', 'desc'));
    const unsubscribeArchive = onSnapshot(qArchive, (snapshot) => {
      setArchive(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ArchiveItem)));
    });

    const qRigor = query(collection(db, 'rigor_content'), orderBy('order', 'asc'));
    const unsubscribeRigor = onSnapshot(qRigor, (snapshot) => {
      setRigorContent(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RigorContent)));
    });

    return () => {
      unsubscribeArchive();
      unsubscribeRigor();
    };
  }, []);

  const handleSubmitManuscript = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'manuscripts'), {
        ...manuscript,
        status: 'pending',
        submittedAt: serverTimestamp()
      });
      setShowSubmitModal(false);
      setManuscript({ name: '', institution: '', email: '', content: '', pdfUrl: '' });
      alert("Manuscript submitted successfully for review.");
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddRigor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newRigorText) return;
    try {
      await addDoc(collection(db, 'rigor_content'), {
        text: newRigorText,
        order: rigorContent.length,
        createdAt: serverTimestamp()
      });
      setNewRigorText('');
      setShowRigorModal(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
        <div className="max-w-3xl">
          <span className="text-[10px] font-black text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">INSTITUTIONAL ARCHIVE</span>
          <h1 className="font-newsreader text-6xl text-[#020617] italic leading-tight mb-8 tracking-tight">Knowledge. Vision. Sovereignty.</h1>
          <p className="text-xl text-[#020617]/60 leading-relaxed italic">
            A curated repository of deep economic research and strategic documentation, preserving the intellectual heritage of Nepal's youth movement.
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowSubmitModal(true)}
            className="px-8 py-5 border-2 border-arthneeti-green text-arthneeti-green rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-arthneeti-green hover:text-white transition-all"
          >
            SUBMIT MANUSCRIPT
          </button>
        </div>
      </header>

      <section className="space-y-12 mb-32">
        {archive.length > 0 ? archive.map((paper, i) => (
          <motion.article 
            key={paper.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[60px] border border-[#0F6E56]/10 overflow-hidden flex flex-col lg:flex-row shadow-sm hover:shadow-2xl transition-all duration-700 group"
          >
            <div className="lg:w-2/5 relative overflow-hidden h-80 lg:h-auto">
              <img src={paper.image} alt={paper.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-arthneeti-green/20" />
            </div>
            <div className="lg:w-3/5 p-12 md:p-20 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-10">
                  <span className="px-5 py-2 bg-arthneeti-green/10 text-arthneeti-green rounded-xl text-[10px] font-black uppercase tracking-widest">
                    {paper.category}
                  </span>
                  <span className="text-[10px] font-bold text-[#020617]/30 uppercase tracking-widest">{paper.date}</span>
                </div>
                <h3 className="font-newsreader text-5xl text-[#020617] italic mb-8 leading-tight group-hover:text-arthneeti-green transition-colors tracking-tight">
                  {paper.title}
                </h3>
                <p className="text-lg text-[#020617]/60 italic leading-relaxed mb-12">
                  "{paper.abstract}"
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#020617]/5 pt-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FDFBF7] border border-[#0F6E56]/10 flex items-center justify-center font-bold text-xs text-arthneeti-green">
                    {paper.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#020617]">{paper.author}</p>
                    <p className="text-[10px] text-[#020617]/40 uppercase font-black tracking-widest">Fellow</p>
                  </div>
                </div>
                <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#020617]/40 hover:text-arthneeti-green transition-all">
                  <span className="material-symbols-outlined text-lg">download</span>
                  DOWNLOAD PDF
                </button>
              </div>
            </div>
          </motion.article>
        )) : (
          <div className="text-center py-32 bg-white rounded-[60px] border border-dashed border-arthneeti-green/20">
            <p className="text-arthneeti-green/40 italic">The archive is currently empty.</p>
          </div>
        )}
      </section>

      <section className="bg-arthneeti-green text-white p-16 md:p-32 rounded-[80px] relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[120px] -mr-48 -mb-48" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-newsreader text-6xl italic leading-tight">Upholding Academic Rigor.</h2>
              {user && (
                <button 
                  onClick={() => setShowRigorModal(true)}
                  className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              )}
            </div>
            
            <div className="space-y-8 mb-12">
              {rigorContent.length > 0 ? rigorContent.map(item => (
                <p key={item.id} className="text-xl text-white/70 leading-relaxed italic">
                  {item.text}
                </p>
              )) : (
                <p className="text-xl text-white/40 leading-relaxed italic">
                  Every publication in the Arthneeti Archive undergoes a rigorous peer-review process by our Board of Researchers to ensure objective financial analysis.
                </p>
              )}
            </div>

            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-4xl font-newsreader italic mb-2">42+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Papers Published</p>
              </div>
              <div className="text-center border-l border-white/10 pl-8">
                <p className="text-4xl font-newsreader italic mb-2">1.2k</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Citations</p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-2xl p-12 rounded-[48px] border border-white/10">
            <span className="text-[10px] font-black text-amber-400 mb-6 block uppercase tracking-widest">SUBMISSION PORTAL</span>
            <h3 className="font-newsreader text-3xl italic mb-6">Ready to contribute?</h3>
            <p className="text-base text-white/60 mb-10 leading-relaxed">
              We welcome original research, policy briefs, and market analysis from students and researchers across Nepal.
            </p>
            <button 
              onClick={() => setShowSubmitModal(true)}
              className="w-full bg-white text-arthneeti-green py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-amber-400 hover:text-[#020617] transition-all"
            >
              START SUBMISSION
            </button>
          </div>
        </div>
      </section>

      {/* Manuscript Submission Modal */}
      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowSubmitModal(false)} className="absolute inset-0 bg-[#020617]/40 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="bg-white border border-[#0F6E56]/10 p-8 md:p-12 rounded-[40px] max-w-2xl w-full shadow-2xl relative overflow-y-auto max-h-[90vh]">
              <button onClick={() => setShowSubmitModal(false)} className="absolute top-8 right-8 text-[#020617]/40 hover:text-[#020617]">
                <span className="material-symbols-outlined">close</span>
              </button>
              <h2 className="font-newsreader text-4xl italic text-[#020617] mb-8">Submit Manuscript</h2>
              <form onSubmit={handleSubmitManuscript} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Full Name</label>
                    <input required type="text" value={manuscript.name} onChange={e => setManuscript({...manuscript, name: e.target.value})} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Institution</label>
                    <input required type="text" value={manuscript.institution} onChange={e => setManuscript({...manuscript, institution: e.target.value})} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Email Address</label>
                    <input required type="email" value={manuscript.email} onChange={e => setManuscript({...manuscript, email: e.target.value})} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">PDF Document Link</label>
                    <input required type="url" value={manuscript.pdfUrl} onChange={e => setManuscript({...manuscript, pdfUrl: e.target.value})} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none" placeholder="Link to Google Drive or Paper" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Abstract / Content Summary</label>
                  <textarea required value={manuscript.content} onChange={e => setManuscript({...manuscript, content: e.target.value})} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none h-40 resize-none" />
                </div>
                <button type="submit" className="w-full bg-arthneeti-green text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#064e3b] transition-all shadow-xl">SUBMIT FOR REVIEW</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Rigor Content Modal */}
      <AnimatePresence>
        {showRigorModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowRigorModal(false)} className="absolute inset-0 bg-[#020617]/40 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="bg-white p-8 rounded-[40px] max-w-lg w-full shadow-2xl relative">
              <h2 className="font-newsreader text-3xl italic text-[#020617] mb-6">Add Rigor Statement</h2>
              <form onSubmit={handleAddRigor} className="space-y-6">
                <textarea required value={newRigorText} onChange={e => setNewRigorText(e.target.value)} className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none h-32 resize-none" placeholder="Statement about academic standards..." />
                <button type="submit" className="w-full bg-arthneeti-green text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-widest">ADD STATEMENT</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function LandingPage() {
  const { handleJoinAction } = useAuth();

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#FDFBF7]"
    >
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden px-4 md:px-12">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#FDFBF7]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_#0F6E5615,_transparent_70%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_#fbbf2415,_transparent_70%)]" />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[10px] font-black text-arthneeti-green mb-8 block uppercase tracking-[0.6em]"
          >
            NEPAL'S STUDENT-LED FINANCIAL COLLECTIVE
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-newsreader text-7xl md:text-9xl text-[#020617] italic leading-[0.9] mb-12 tracking-tighter"
          >
            Think Big. <br />
            Invest Smart. <br />
            Lead Nepal.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-[#020617]/60 max-w-2xl mx-auto mb-16 italic leading-relaxed"
          >
            Empowering the next generation of Nepalese leaders through deep economic research, market analysis, and financial literacy.
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/community" className="bg-arthneeti-green text-white px-12 py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#064e3b] transition-all shadow-2xl">
              JOIN THE COMMUNITY
            </Link>
            <Link to="/mission" className="bg-white border-2 border-arthneeti-green text-arthneeti-green px-12 py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-arthneeti-green hover:text-white transition-all shadow-xl">
              OUR MISSION
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[10px] font-black uppercase tracking-widest">SCROLL</span>
          <div className="w-[1px] h-12 bg-[#020617]" />
        </motion.div>
      </section>

      {/* Values Quick-Grid */}
      <section className="py-32 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: 'Gyan', desc: 'The pursuit of deep financial knowledge and market intelligence.' },
            { title: 'Unnati', desc: 'Strategic progress through informed investment and leadership.' },
            { title: 'Satya', desc: 'Integrity and truth as the bedrock of our research and community.' },
          ].map((val, i) => (
            <div key={val.title} className="group">
              <span className="text-[10px] font-black text-arthneeti-green opacity-20 block mb-6 group-hover:opacity-100 transition-opacity">0{i+1}</span>
              <h2 className="font-newsreader text-4xl text-[#020617] italic mb-6 tracking-tight group-hover:text-arthneeti-green transition-colors">{val.title}</h2>
              <p className="text-lg text-[#020617]/60 italic leading-relaxed">
                "{val.desc}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats/Movement Section */}
      <section className="bg-arthneeti-green text-white py-40 rounded-[100px] mx-4 md:mx-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,_rgba(251,191,36,0.1),_transparent_60%)]" />
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-newsreader text-6xl italic leading-tight mb-16 tracking-tight">Bridging the gap between Himalayan markets and global opportunity.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'MEMBERS', value: '1.2k+' },
              { label: 'SCHOOLS', value: '45+' },
              { label: 'PAPERS', value: '42' },
              { label: 'EVENTS', value: '18' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-5xl font-newsreader italic mb-3">{stat.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-40 text-center">
        <h2 className="font-newsreader text-5xl text-[#020617] italic mb-12 tracking-tight">Become part of the movement.</h2>
        <button 
          onClick={handleJoinAction}
          className="bg-arthneeti-green text-white px-16 py-6 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#064e3b] transition-all shadow-2xl"
        >
          JOIN ARTHNEETI TODAY
        </button>
      </section>
    </motion.main>
  );
}

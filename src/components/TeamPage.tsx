import { motion } from 'motion/react';

const team = [
  { 
    name: 'Akshat Karki', 
    initials: 'AK', 
    role: 'President', 
    bio: 'Visionary leader dedicated to democratizing financial intelligence across Nepal. Akshat spearheads the strategic direction of Arthneeti.',
    email: 'akshat@arthneeti.org'
  },
  { 
    name: 'Manash Koirala', 
    initials: 'MK', 
    role: 'Vice President', 
    bio: 'Strategic mind focused on building sustainable economic frameworks for the youth. Manash oversees community development and partnerships.',
    email: 'manash@arthneeti.org'
  },
  { 
    name: 'Pranjal Khatiwada', 
    initials: 'PK', 
    role: 'Secretary', 
    bio: 'Operational expert ensuring the smooth execution of our nationwide mission. Pranjal manages the organizational backbone of the collective.',
    email: 'pranjal@arthneeti.org'
  },
  { 
    name: 'Ujjwal Dhungana', 
    initials: 'UD', 
    role: 'Head of Research', 
    bio: 'Leading the discovery of deep economic insights and policy transformation. Ujjwal ensures our content is data-driven and authoritative.',
    email: 'ujjwal@arthneeti.org'
  },
];

export default function TeamPage() {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      <header className="text-center mb-24">
        <span className="text-[10px] font-bold text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">BOARD OF DIRECTORS</span>
        <h1 className="font-newsreader text-6xl text-[#020617] italic mb-6 tracking-tight">The People Behind the Movement</h1>
        <p className="text-lg text-[#020617]/60 max-w-2xl mx-auto leading-relaxed">
          Arthneeti is led by a dedicated board of student leaders and researchers committed to fostering financial sovereignty in Nepal.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {team.map((member, i) => (
          <motion.div 
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center group bg-white p-10 rounded-[40px] shadow-sm border border-[#0F6E56]/5 hover:shadow-xl transition-all duration-500"
          >
            <div className="w-32 h-32 bg-arthneeti-green flex items-center justify-center rounded-full mb-8 shadow-lg group-hover:scale-105 transition-all duration-500">
              <span className="font-newsreader text-4xl text-white italic font-bold">{member.initials}</span>
            </div>
            <h4 className="font-newsreader text-2xl text-[#020617] italic mb-2 tracking-tight">{member.name}</h4>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em] mb-6">{member.role}</p>
            <p className="text-sm text-[#020617]/70 leading-relaxed min-h-[80px]">
              {member.bio}
            </p>
            <div className="flex gap-6 mt-8">
              <a href={`mailto:${member.email}`} className="material-symbols-outlined text-lg text-[#020617]/20 hover:text-arthneeti-green transition-colors">mail</a>
              <span className="material-symbols-outlined text-lg text-[#020617]/20 hover:text-arthneeti-green cursor-pointer transition-colors">link</span>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="mt-32 bg-arthneeti-green text-white p-16 md:p-24 rounded-[60px] text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32" />
        <div className="relative z-10">
          <h2 className="font-newsreader text-4xl italic mb-8">Join the movement for financial intelligence.</h2>
          <button className="bg-white text-arthneeti-green px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-cream transition-all shadow-xl">
            CONTACT THE BOARD
          </button>
        </div>
      </section>
    </motion.main>
  );
}

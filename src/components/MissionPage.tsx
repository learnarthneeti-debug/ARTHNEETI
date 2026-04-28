import { motion } from 'motion/react';

export default function MissionPage() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-10"
    >
      <section className="relative bg-arthneeti-green text-white py-32 rounded-[60px] overflow-hidden mb-12 shadow-2xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            className="w-full h-full object-cover grayscale" 
            alt="Himalayas" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS3hqgYoeSn1DGxCi9rZnq8mY_ysZsfj5nh-1FwpWZbDaL0YyHMzUYtbwy-wjZ5ux8v6ofPu25f1SJHLBj5GD7ppEGKJPufPMM0hxsI85Um9yEG5_oU10q1bKzzv0EcWkNp8k7Gg12c8YQChAOlnPOkADTyh76_zCzzrzBGOq-eSEJxQtB_1uoVMzoC1GlcLv5omhfJ-wchCWvbMgQAO3Ckog78ZwGzdRvl_U67oODkJ_jQQH7ZjMeejVT_8jkdudCByZa4p4ajQ" 
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] font-black tracking-[0.5em] text-amber-400 uppercase mb-8 block">ABOUT THE COLLECTIVE</span>
          <h1 className="font-newsreader text-6xl md:text-8xl text-white italic mb-10 max-w-5xl mx-auto leading-[0.9] tracking-tighter">
            Bridging Wisdom & Opportunity.
          </h1>
          <p className="font-newsreader text-2xl text-white/60 italic mb-12 max-w-3xl mx-auto leading-relaxed">
            "ठूलो सोचौं, समझदारीका साथ लगानी गरौं, नेपालको नेतृत्व गरौं।"
          </p>
          <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 -mt-24 relative z-20 px-4">
        <div className="lg:col-span-7 bg-white p-16 rounded-[48px] shadow-xl border border-[#0F6E56]/10">
          <span className="text-[10px] font-black text-arthneeti-green mb-6 block uppercase tracking-[0.3em]">THE MISSION</span>
          <h2 className="text-4xl font-newsreader italic text-[#020617] mb-8 tracking-tight">Empowering Nepal's Next Generation</h2>
          <p className="text-lg text-[#020617]/60 leading-relaxed italic">
            Arthneeti is dedicated to bridging the financial literacy gap across the Himalayas. We provide the tools, community, and knowledge necessary for young Nepalese citizens to navigate modern global markets while remaining grounded in local economic sovereignty.
          </p>
        </div>
        
        <div className="lg:col-span-5 bg-amber-400 p-16 rounded-[48px] shadow-xl flex flex-col justify-center border border-black/5">
          <span className="text-[10px] font-black text-[#020617]/40 mb-6 block uppercase tracking-[0.3em]">THE VISION</span>
          <h2 className="text-3xl font-newsreader italic text-[#020617] mb-6 tracking-tight">Financial Sovereignty for All</h2>
          <p className="text-lg text-[#020617]/60 leading-relaxed italic">
            "To become the definitive institutional voice for financial intelligence in Nepal, fostering a culture of informed investment and ethical wealth creation."
          </p>
        </div>
      </div>

      <section className="py-40">
        <div className="text-center mb-24">
          <span className="text-[10px] font-black text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">CORE VALUES</span>
          <h2 className="font-newsreader text-5xl text-[#020617] italic tracking-tight">The Pillars of Participation</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { title: 'Gyan', sub: 'Knowledge', icon: 'menu_book', desc: 'Data-driven decisions and continuous learning as the foundation of investment strategy.' },
            { title: 'Parivartan', sub: 'Change', icon: 'autofps_select', desc: 'Adapting to modern markets while honoring our heritage to drive economic growth.' },
            { title: 'Samriddhi', sub: 'Prosperity', icon: 'trending_up', desc: 'Creating shared wealth that empowers the community and builds a sustainable future.' },
            { title: 'Unnati', sub: 'Progress', icon: 'insights', desc: 'Fostering industrial and personal growth through strategic financial intelligence.' },
            { title: 'Sahabhagita', sub: 'Participation', icon: 'groups', desc: 'Building an inclusive movement where every voice contributes to collective success.' },
            { title: 'Satya', sub: 'Truth', icon: 'verified', desc: 'Maintaining absolute integrity and transparency in all financial and research endeavors.' },
          ].map(val => (
            <div key={val.title} className="bg-white p-12 rounded-[44px] shadow-sm border border-[#0F6E56]/5 hover:shadow-xl transition-all duration-500 group">
              <div className="w-14 h-14 bg-arthneeti-green/5 text-arthneeti-green rounded-2xl flex items-center justify-center mb-8 border border-arthneeti-green/10 group-hover:bg-arthneeti-green group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-2xl">{val.icon}</span>
              </div>
              <h3 className="font-newsreader text-3xl text-[#020617] italic mb-1 tracking-tight">{val.title}</h3>
              <p className="text-[10px] text-arthneeti-green font-black uppercase tracking-[0.2em] mb-6">{val.sub}</p>
              <p className="text-sm text-[#020617]/60 leading-relaxed italic">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white p-16 md:p-32 rounded-[80px] border border-[#0F6E56]/10 text-center mb-24 shadow-sm">
        <h2 className="font-newsreader text-5xl text-[#020617] italic mb-8 tracking-tight">Our Philosophy</h2>
        <p className="text-xl text-[#020617]/60 max-w-3xl mx-auto leading-relaxed italic">
          We believe that financial literacy is not just about wealth accumulation, but about regional empowerment. By understanding the flow of capital, the youth of Nepal can direct the future of the nation.
        </p>
      </section>
    </motion.main>
  );
}

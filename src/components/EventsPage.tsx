import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, Timestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';

interface ArthneetiEvent {
  id: string;
  title: string;
  date: Timestamp;
  time: string;
  school: string;
  city: string;
  type: string;
  seats: number;
  image: string;
  description?: string;
  createdAt: Timestamp;
}

export default function EventsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [events, setEvents] = useState<ArthneetiEvent[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    school: '',
    city: '',
    type: 'Workshop',
    seats: 50,
    image: 'https://images.unsplash.com/photo-1540575861501-7ad05863f1fb?auto=format&fit=crop&q=80&w=2000',
    description: ''
  });

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('date', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedEvents = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ArthneetiEvent[];
      setEvents(fetchedEvents);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      await addDoc(collection(db, 'events'), {
        ...newEvent,
        date: Timestamp.fromDate(new Date(newEvent.date)),
        createdAt: serverTimestamp(),
        authorId: user.uid
      });
      setShowCreateModal(false);
      setNewEvent({
        title: '',
        date: '',
        time: '',
        school: '',
        city: '',
        type: 'Workshop',
        seats: 50,
        image: 'https://images.unsplash.com/photo-1540575861501-7ad05863f1fb?auto=format&fit=crop&q=80&w=2000',
        description: ''
      });
    } catch (error) {
      console.error("Error creating event:", error);
    }
  };

  const now = new Date();
  const filteredEvents = events.filter(event => {
    const eventDate = event.date.toDate();
    if (activeTab === 'upcoming') {
      return eventDate >= now;
    } else {
      return eventDate < now;
    }
  });

  const nextEvent = events.find(e => e.date.toDate() >= now);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-12 py-24"
    >
      <header className="mb-24 text-center">
        <span className="text-[10px] font-bold text-arthneeti-green mb-4 block uppercase tracking-[0.4em]">MOVEMENT IN ACTION</span>
        <h1 className="font-newsreader text-6xl text-[#020617] italic mb-8 tracking-tight">Live Events & Sessions</h1>
        <p className="text-lg text-[#020617]/60 max-w-2xl mx-auto leading-relaxed italic">
          Empowering schools and colleges through real-world financial literacy sessions and interactive workshops.
        </p>
        
        {user && (
          <button 
            onClick={() => setShowCreateModal(true)}
            className="mt-12 bg-arthneeti-green text-white px-10 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
          >
            Host an Event
          </button>
        )}
      </header>

      {/* Featured Event Hook */}
      {nextEvent && (
        <section className="mb-32 relative group overflow-hidden rounded-[48px] bg-arthneeti-green min-h-[500px] flex items-center">
          <div className="absolute inset-0 opacity-40">
            <img src={nextEvent.image} alt="Featured" className="w-full h-full object-cover grayscale brightness-50" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10 p-12 md:p-24 text-white max-w-3xl">
            <span className="bg-amber-500 text-[#020617] px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-8 inline-block">NEXT SESSION</span>
            <h2 className="font-newsreader text-5xl italic mb-6 leading-tight">{nextEvent.title}</h2>
            <div className="flex flex-wrap gap-8 mb-12">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-500">calendar_today</span>
                <span className="text-sm font-medium">{nextEvent.date.toDate().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-500">location_on</span>
                <span className="text-sm font-medium">{nextEvent.school}, {nextEvent.city}</span>
              </div>
            </div>
            <button className="bg-white text-arthneeti-green px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-amber-400 hover:text-[#020617] transition-all shadow-2xl">
              REGISTER FOR SESSION
            </button>
          </div>
        </section>
      )}

      <div className="flex justify-between items-center mb-12 border-b border-[#020617]/10 pb-4">
        <div className="flex gap-12">
          {(['upcoming', 'past'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] font-bold uppercase tracking-widest pb-3 relative transition-all ${activeTab === tab ? 'text-arthneeti-green' : 'text-[#020617]/40 hover:text-[#020617]'}`}
            >
              {tab} Events
              {activeTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-arthneeti-green" />}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 border-4 border-arthneeti-green/20 border-t-arthneeti-green rounded-full animate-spin" />
        </div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredEvents.map((event) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group bg-white rounded-[40px] border border-[#0F6E56]/5 p-8 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="px-4 py-2 bg-cream border border-arthneeti-green/20 rounded-xl">
                  <span className="text-[10px] font-bold text-arthneeti-green uppercase tracking-widest">{event.type}</span>
                </div>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{event.seats} Seats Available</span>
              </div>
              <h3 className="font-newsreader text-3xl text-[#020617] italic mb-6 group-hover:text-arthneeti-green transition-colors">{event.title}</h3>
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-4 text-[#020617]/60">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-sm font-medium">{event.time} | {event.date.toDate().toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-4 text-[#020617]/60">
                  <span className="material-symbols-outlined text-sm">school</span>
                  <span className="text-sm font-medium">{event.school}, {event.city}</span>
                </div>
              </div>
              <button className="w-full border-2 border-arthneeti-green text-arthneeti-green py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-arthneeti-green hover:text-white transition-all">
                SECURE YOUR SPOT
              </button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-[#0F6E56]/20">
          <p className="text-[#020617]/40 italic">No {activeTab} events found.</p>
        </div>
      )}

      {/* Create Event Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateModal(false)}
              className="absolute inset-0 bg-[#020617]/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white border border-[#0F6E56]/10 p-8 md:p-12 rounded-[40px] max-w-2xl w-full shadow-2xl relative overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setShowCreateModal(false)}
                className="absolute top-8 right-8 text-[#020617]/40 hover:text-[#020617]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              
              <h2 className="font-newsreader text-4xl italic text-[#020617] mb-8">Host a Session</h2>
              
              <form onSubmit={handleCreateEvent} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Event Title</label>
                    <input 
                      required
                      type="text"
                      value={newEvent.title}
                      onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                      placeholder="e.g. Modern NEPSE Strategy"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Event Type</label>
                    <select 
                      value={newEvent.type}
                      onChange={e => setNewEvent({...newEvent, type: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all appearance-none"
                    >
                      <option>Workshop</option>
                      <option>Seminar</option>
                      <option>Policy Discussion</option>
                      <option>Guest Lecture</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Date</label>
                    <input 
                      required
                      type="date"
                      value={newEvent.date}
                      onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Time</label>
                    <input 
                      required
                      type="text"
                      value={newEvent.time}
                      onChange={e => setNewEvent({...newEvent, time: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                      placeholder="e.g. 2:00 PM - 4:00 PM"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Institution / School</label>
                    <input 
                      required
                      type="text"
                      value={newEvent.school}
                      onChange={e => setNewEvent({...newEvent, school: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">City</label>
                    <input 
                      required
                      type="text"
                      value={newEvent.city}
                      onChange={e => setNewEvent({...newEvent, city: e.target.value})}
                      className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Description</label>
                  <textarea 
                    value={newEvent.description}
                    onChange={e => setNewEvent({...newEvent, description: e.target.value})}
                    className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all h-32 resize-none"
                    placeholder="Provide details about the session..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#020617]/40">Banner Image URL</label>
                  <input 
                    type="url"
                    value={newEvent.image}
                    onChange={e => setNewEvent({...newEvent, image: e.target.value})}
                    className="w-full bg-[#fdfbf7] border border-[#0F6E56]/10 rounded-xl p-4 text-sm outline-none focus:border-arthneeti-green transition-all"
                    placeholder="https://..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-arthneeti-green text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#064e3b] transition-all shadow-xl"
                >
                  PUBLISH EVENT
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <section className="mt-40 border-t border-[#020617]/10 pt-40 mb-20 text-center">
        <h2 className="font-newsreader text-5xl text-[#020617] italic mb-8 tracking-tight">Invite Arthneeti to Your Institution</h2>
        <p className="text-lg text-[#020617]/60 max-w-xl mx-auto mb-12 italic">
          We bring high-impact financial literacy sessions directly to your students. Let's build the next generation of investors together.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-12 text-[#020617]">
          <div className="flex items-center justify-center gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-arthneeti-green group-hover:scale-110 transition-transform">mail</span>
            <span className="text-sm font-bold tracking-widest uppercase border-b border-arthneeti-green/20 pb-1">learnarthneeti@gmail.com</span>
          </div>
          <div className="flex items-center justify-center gap-4 group cursor-pointer">
            <span className="material-symbols-outlined text-arthneeti-green group-hover:scale-110 transition-transform">phone</span>
            <span className="text-sm font-bold tracking-widest uppercase border-b border-arthneeti-green/20 pb-1">9866898759</span>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

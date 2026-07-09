import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { Plane, Calendar, MapPin, Sparkles, Plus, CheckCircle, Clock, Save, Lock, Landmark, Utensils, Compass, Bus, Ticket } from 'lucide-react';

interface TravelPlannerProps {
  user: any;
  translations: any;
}

interface Activity {
  day: number;
  title: string;
  description: string;
  time: string;
  type: 'match' | 'hotel' | 'food' | 'sightseeing' | 'transit';
}

export default function TravelPlanner({ user, translations }: TravelPlannerProps) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('Los Angeles');
  const [startDate, setStartDate] = useState('2026-06-11');
  const [endDate, setEndDate] = useState('2026-06-14');
  const [favoriteTeam, setFavoriteTeam] = useState('United States');
  const [stadium, setStadium] = useState('SoFi Stadium');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [savedItineraries, setSavedItineraries] = useState<any[]>([]);

  // Local Checklist States
  const [checklist, setChecklist] = useState([
    { id: 'c1', task: 'Valid Passport / Visa (US/MEX/CAN)', checked: true },
    { id: 'c2', task: 'Match Tickets (Securely saved in FanVerse)', checked: false },
    { id: 'c3', task: 'Booked Stadium area hotel', checked: false },
    { id: 'c4', task: 'Digital FanTransit Pass activated', checked: false },
    { id: 'c5', task: 'National jersey & face paint packed', checked: false },
    { id: 'c6', task: 'Cashless Credit Card ready', checked: true }
  ]);

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const loadSavedItineraries = async () => {
    if (!user || user.isAnonymous) return;
    try {
      const q = query(collection(db, 'itineraries'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const items: any[] = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setSavedItineraries(items);
    } catch (err) {
      console.error('Error fetching itineraries:', err);
    }
  };

  useEffect(() => {
    loadSavedItineraries();
  }, [user]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin,
          destinationCity: destination,
          startDate,
          endDate,
          favoriteTeam,
          stadium
        })
      });
      const data = await res.json();
      if (data.activities) {
        setActivities(data.activities);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveItinerary = async () => {
    if (!user || user.isAnonymous) {
      alert(translations.cantSaveGuest);
      return;
    }
    if (activities.length === 0) return;

    setSaveLoading(true);
    try {
      await addDoc(collection(db, 'itineraries'), {
        userId: user.uid,
        origin,
        destinationCity: destination,
        startDate,
        endDate,
        favoriteTeam,
        stadium,
        activities,
        createdAt: new Date().toISOString()
      });
      alert(translations.createSuccess);
      loadSavedItineraries();
    } catch (err) {
      console.error(err);
      alert('Error saving itinerary. Please try again.');
    } finally {
      setSaveLoading(false);
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'match':
        return <Ticket className="w-4 h-4 text-emerald-400" />;
      case 'hotel':
        return <Save className="w-4 h-4 text-emerald-400" />;
      case 'food':
        return <Utensils className="w-4 h-4 text-emerald-400" />;
      case 'sightseeing':
        return <Landmark className="w-4 h-4 text-emerald-400" />;
      case 'transit':
      default:
        return <Bus className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="h-full overflow-y-auto space-y-6 pr-1 pb-6">
      {/* Header Banner */}
      <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl">
        <h3 className="font-bold text-white text-base mb-1">{translations.smartTravel}</h3>
        <p className="text-slate-400 text-xs">Let our AI build an immersive 3-day travel itinerary with match highlights and transit guide lines.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Generator Form */}
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col space-y-4">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin [animation-duration:8s]" />
            AI Itinerary Builder
          </h4>

          <form onSubmit={handleGenerate} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">{translations.originCity}</label>
              <input
                type="text"
                required
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. Buenos Aires, ARG or Chicago, USA"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">{translations.destinationCity}</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  <option value="Los Angeles">Los Angeles, CA</option>
                  <option value="Toronto">Toronto, CAN</option>
                  <option value="New York/New Jersey">NY/NJ Metro</option>
                  <option value="Atlanta">Atlanta, GA</option>
                  <option value="Mexico City">Mexico City, MEX</option>
                  <option value="Miami">Miami, FL</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Stadium</label>
                <select
                  value={stadium}
                  onChange={(e) => setStadium(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  <option value="SoFi Stadium">SoFi Stadium</option>
                  <option value="BMO Field">BMO Field</option>
                  <option value="MetLife Stadium">MetLife Stadium</option>
                  <option value="Mercedes-Benz Stadium">Mercedes-Benz Stadium</option>
                  <option value="Estadio Azteca">Estadio Azteca</option>
                  <option value="Hard Rock Stadium">Hard Rock Stadium</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl py-2.5 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Plane className="w-4 h-4" />
                  {translations.createPlan}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Travel Preparation Checklist */}
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col space-y-3">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Match Day Preparation Checklist
          </h4>

          <div className="space-y-2 flex-1">
            {checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className="flex items-center gap-3 p-2 bg-slate-950 border border-slate-850/50 hover:border-slate-800 rounded-xl cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => {}} // toggled via parent click
                  className="rounded text-emerald-500 focus:ring-emerald-500/50 bg-slate-900 border-slate-750"
                />
                <span className={`text-xs ${item.checked ? 'line-through text-slate-500' : 'text-slate-300 font-medium'}`}>
                  {item.task}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generated Itinerary Output */}
      {activities.length > 0 && (
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h4 className="font-bold text-white text-base">Your Custom 3-Day Plan</h4>
              <p className="text-slate-400 text-xs mt-0.5">Route: {origin} ➔ {destination}</p>
            </div>

            <button
              onClick={handleSaveItinerary}
              disabled={saveLoading}
              className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 active:bg-emerald-500/30 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              {saveLoading ? 'Saving...' : 'Save Itinerary'}
            </button>
          </div>

          {/* Timeline */}
          <div className="relative border-l border-slate-800 ml-4 pl-5 space-y-5">
            {activities.map((act, idx) => (
              <div key={idx} className="relative">
                {/* Timeline node icon */}
                <span className="absolute -left-[31px] top-0 w-6 h-6 rounded-lg bg-slate-950 border border-emerald-500/30 flex items-center justify-center shadow">
                  {getIconForType(act.type)}
                </span>

                <div>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
                    <span>Day {act.day}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-400" />
                      {act.time}
                    </span>
                  </div>
                  <h5 className="font-bold text-white text-sm mt-1">{act.title}</h5>
                  <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Saved Itineraries Gallery */}
      {savedItineraries.length > 0 && (
        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 space-y-3">
          <h4 className="font-bold text-white text-sm">Your Saved World Cup Itineraries</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedItineraries.map((itinerary) => (
              <div
                key={itinerary.id}
                onClick={() => setActivities(itinerary.activities)}
                className="bg-slate-950 border border-slate-850/60 hover:border-emerald-500/40 p-3.5 rounded-xl cursor-pointer transition-all flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-white text-xs">Trip to {itinerary.destinationCity}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Origin: {itinerary.origin} • Team: {itinerary.favoriteTeam}</div>
                </div>
                <Compass className="w-4 h-4 text-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
